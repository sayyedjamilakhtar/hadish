"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  QuizAttemptRecord,
  ReviewRating,
  WordbookSettings,
  WordbookState,
  WordLearningStatus,
  WordReviewProgress,
} from "@/types";
import { VOCAB_MEMORIZED_STORAGE_KEY } from "./vocabs";

export type AppLang = "urdu" | "english";

export const WORDBOOK_STORAGE_KEY = "hadish_wordbook_v1";
const WORDBOOK_SYNC_EVENT = "hadish_wordbook_change";

export const DEFAULT_COLLECTIONS = [
  "Words in Salah",
  "Difficult Vocabulary",
  "Words I Mastered",
  "Words to Remember",
] as const;

const DEFAULT_SETTINGS: WordbookSettings = {
  dailyGoal: 5,
  arabicFontScale: "lg",
  readerTheme: "cream",
  showTransliteration: true,
  showBothLanguages: true,
};

const DEFAULT_STATE: WordbookState = {
  progressByRank: {},
  bookmarks: [],
  bookPageBookmarks: [],
  notesByRank: {},
  collectionsByRank: {},
  highlightedRanks: [],
  lastReaderPageIndex: 0,
  dailyActivity: {},
  quizAttempts: [],
  settings: DEFAULT_SETTINGS,
};

export function getTodayDateKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function computeStreaks(dailyActivity: Record<string, number>): {
  currentStreak: number;
  longestStreak: number;
  todayCount: number;
} {
  const todayKey = getTodayDateKey();
  const todayCount = dailyActivity[todayKey] ?? 0;

  let currentStreak = 0;
  const cursor = new Date();
  if (todayCount === 0) {
    // Allow yesterday if learner hasn't reviewed yet today
    cursor.setDate(cursor.getDate() - 1);
  }
  while (true) {
    const key = getTodayDateKey(cursor);
    if ((dailyActivity[key] ?? 0) > 0) {
      currentStreak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  const activeDates = Object.entries(dailyActivity)
    .filter(([, count]) => count > 0)
    .map(([d]) => d)
    .sort();

  let longestStreak = 0;
  let run = 0;
  let prevTime: number | null = null;
  for (const d of activeDates) {
    const t = new Date(d + "T00:00:00").getTime();
    if (prevTime !== null && Math.round((t - prevTime) / 86400000) === 1) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > longestStreak) longestStreak = run;
    prevTime = t;
  }

  return {
    currentStreak,
    longestStreak: Math.max(longestStreak, currentStreak),
    todayCount,
  };
}

export function useHadishLang() {
  const [lang, setLang] = useState<AppLang>("urdu");

  useEffect(() => {
    const saved = localStorage.getItem("hadish_lang");
    if (saved === "english" || saved === "urdu") {
      setLang(saved);
    }

    const handleLangChange = (e: Event) => {
      const customEvent = e as CustomEvent<AppLang>;
      if (customEvent.detail === "english" || customEvent.detail === "urdu") {
        setLang(customEvent.detail);
      }
    };

    window.addEventListener("hadish_lang_change", handleLangChange);
    return () => window.removeEventListener("hadish_lang_change", handleLangChange);
  }, []);

  return { lang, isUrdu: lang === "urdu" };
}

function readLegacyMemorizedRanks(): number[] {
  try {
    const raw = localStorage.getItem(VOCAB_MEMORIZED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((n): n is number => typeof n === "number" && Number.isFinite(n))
      : [];
  } catch {
    return [];
  }
}

function readWordbookFromStorage(): WordbookState {
  try {
    const raw = localStorage.getItem(WORDBOOK_STORAGE_KEY);
    if (!raw) {
      // Migrate legacy memorized ranks cleanly if present
      const legacy = readLegacyMemorizedRanks();
      if (legacy.length === 0) return DEFAULT_STATE;
      const now = new Date().toISOString();
      const nextReview = new Date(Date.now() + 7 * 86400000).toISOString();
      const progressByRank: Record<number, WordReviewProgress> = {};
      for (const r of legacy) {
        progressByRank[r] = {
          status: "learned",
          intervalMinutes: 7 * 1440,
          repetitions: 1,
          lapses: 0,
          lastReviewedAt: now,
          nextReviewAt: nextReview,
        };
      }
      return { ...DEFAULT_STATE, progressByRank };
    }
    const parsed = JSON.parse(raw) as Partial<WordbookState>;
    return {
      progressByRank: parsed.progressByRank ?? {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      bookPageBookmarks: Array.isArray(parsed.bookPageBookmarks)
        ? parsed.bookPageBookmarks
        : [],
      notesByRank: parsed.notesByRank ?? {},
      collectionsByRank: parsed.collectionsByRank ?? {},
      highlightedRanks: Array.isArray(parsed.highlightedRanks)
        ? parsed.highlightedRanks
        : [],
      lastReaderPageIndex:
        typeof parsed.lastReaderPageIndex === "number"
          ? parsed.lastReaderPageIndex
          : 0,
      dailyActivity: parsed.dailyActivity ?? {},
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
      settings: {
        ...DEFAULT_SETTINGS,
        ...(parsed.settings ?? {}),
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function syncLegacyMemorizedKey(state: WordbookState) {
  try {
    const learned = Object.entries(state.progressByRank)
      .filter(([, p]) => p.status === "learned")
      .map(([rank]) => Number(rank))
      .sort((a, b) => a - b);
    localStorage.setItem(VOCAB_MEMORIZED_STORAGE_KEY, JSON.stringify(learned));
    window.dispatchEvent(
      new CustomEvent("hadish_vocabs_memorized_change", { detail: learned })
    );
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function useWordbookStore() {
  const [state, setState] = useState<WordbookState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readWordbookFromStorage());
    setHydrated(true);

    const handleSync = (e: Event) => {
      const custom = e as CustomEvent<WordbookState>;
      if (custom.detail && typeof custom.detail === "object") {
        setState(custom.detail);
      } else {
        setState(readWordbookFromStorage());
      }
    };

    window.addEventListener(WORDBOOK_SYNC_EVENT, handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener(WORDBOOK_SYNC_EVENT, handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, []);

  const updateState = useCallback(
    (updater: (prev: WordbookState) => WordbookState) => {
      const current = readWordbookFromStorage();
      const next = updater(current);
      setState(next);
      try {
        localStorage.setItem(WORDBOOK_STORAGE_KEY, JSON.stringify(next));
        syncLegacyMemorizedKey(next);
        window.dispatchEvent(new CustomEvent(WORDBOOK_SYNC_EVENT, { detail: next }));
      } catch {
        // Ignore storage quota errors
      }
    },
    []
  );

  const recordReview = useCallback(
    (rank: number, rating: ReviewRating) => {
      updateState((prev) => {
        const existing = prev.progressByRank[rank];
        const nowMs = Date.now();
        const nowIso = new Date(nowMs).toISOString();
        const todayKey = getTodayDateKey(new Date(nowMs));

        let intervalMinutes = 10;
        let status: WordLearningStatus = "learning";
        let repetitions = existing?.repetitions ?? 0;
        let lapses = existing?.lapses ?? 0;

        if (rating === "again") {
          intervalMinutes = 10;
          status = "revision";
          repetitions = 0;
          lapses += 1;
        } else if (rating === "difficult") {
          intervalMinutes = 1440; // 1 day
          status = "learning";
          repetitions += 1;
        } else if (rating === "good") {
          intervalMinutes =
            existing && existing.intervalMinutes >= 1440
              ? Math.round(existing.intervalMinutes * 2)
              : 3 * 1440; // 3 days base
          status = "learned";
          repetitions += 1;
        } else if (rating === "easy") {
          intervalMinutes =
            existing && existing.intervalMinutes >= 3 * 1440
              ? Math.round(existing.intervalMinutes * 2.2)
              : 7 * 1440; // 7 days base
          status = "learned";
          repetitions += 1;
        }

        const nextReviewAt = new Date(nowMs + intervalMinutes * 60000).toISOString();

        return {
          ...prev,
          progressByRank: {
            ...prev.progressByRank,
            [rank]: {
              status,
              intervalMinutes,
              repetitions,
              lapses,
              lastReviewedAt: nowIso,
              nextReviewAt,
            },
          },
          dailyActivity: {
            ...prev.dailyActivity,
            [todayKey]: (prev.dailyActivity[todayKey] ?? 0) + 1,
          },
        };
      });
    },
    [updateState]
  );

  const setWordStatus = useCallback(
    (rank: number, status: WordLearningStatus) => {
      if (status === "learned") {
        recordReview(rank, "good");
        return;
      }
      if (status === "revision") {
        recordReview(rank, "again");
        return;
      }
      if (status === "learning") {
        recordReview(rank, "difficult");
        return;
      }
      updateState((prev) => {
        const copy = { ...prev.progressByRank };
        delete copy[rank];
        return { ...prev, progressByRank: copy };
      });
    },
    [recordReview, updateState]
  );

  const toggleLearned = useCallback(
    (rank: number) => {
      const currentStatus = state.progressByRank[rank]?.status;
      if (currentStatus === "learned") {
        setWordStatus(rank, "new");
      } else {
        recordReview(rank, "good");
      }
    },
    [state.progressByRank, setWordStatus, recordReview]
  );

  const toggleBookmark = useCallback(
    (rank: number) => {
      updateState((prev) => {
        const exists = prev.bookmarks.includes(rank);
        return {
          ...prev,
          bookmarks: exists
            ? prev.bookmarks.filter((r) => r !== rank)
            : [...prev.bookmarks, rank].sort((a, b) => a - b),
        };
      });
    },
    [updateState]
  );

  const toggleBookPageBookmark = useCallback(
    (pageId: string) => {
      updateState((prev) => {
        const exists = prev.bookPageBookmarks.includes(pageId);
        return {
          ...prev,
          bookPageBookmarks: exists
            ? prev.bookPageBookmarks.filter((id) => id !== pageId)
            : [...prev.bookPageBookmarks, pageId],
        };
      });
    },
    [updateState]
  );

  const toggleHighlightedRank = useCallback(
    (rank: number) => {
      updateState((prev) => {
        const exists = prev.highlightedRanks.includes(rank);
        return {
          ...prev,
          highlightedRanks: exists
            ? prev.highlightedRanks.filter((r) => r !== rank)
            : [...prev.highlightedRanks, rank],
        };
      });
    },
    [updateState]
  );

  const saveWordNote = useCallback(
    (rank: number, note: string) => {
      updateState((prev) => {
        const notes = { ...prev.notesByRank };
        if (note.trim() === "") {
          delete notes[rank];
        } else {
          notes[rank] = note;
        }
        return { ...prev, notesByRank: notes };
      });
    },
    [updateState]
  );

  const toggleWordCollection = useCallback(
    (rank: number, collectionName: string) => {
      updateState((prev) => {
        const existing = prev.collectionsByRank[rank] ?? [];
        const has = existing.includes(collectionName);
        const nextList = has
          ? existing.filter((c) => c !== collectionName)
          : [...existing, collectionName];
        const nextMap = { ...prev.collectionsByRank };
        if (nextList.length === 0) {
          delete nextMap[rank];
        } else {
          nextMap[rank] = nextList;
        }
        return { ...prev, collectionsByRank: nextMap };
      });
    },
    [updateState]
  );

  const setLastReaderPageIndex = useCallback(
    (index: number) => {
      updateState((prev) => ({
        ...prev,
        lastReaderPageIndex: Math.max(0, index),
      }));
    },
    [updateState]
  );

  const recordQuizAttempt = useCallback(
    (mode: string, score: number, total: number) => {
      updateState((prev) => {
        const todayKey = getTodayDateKey();
        const attempt: QuizAttemptRecord = {
          id: `${Date.now()}`,
          date: new Date().toISOString(),
          mode,
          score,
          total,
        };
        return {
          ...prev,
          quizAttempts: [attempt, ...prev.quizAttempts].slice(0, 30),
          dailyActivity: {
            ...prev.dailyActivity,
            [todayKey]: (prev.dailyActivity[todayKey] ?? 0) + 1,
          },
        };
      });
    },
    [updateState]
  );

  const updateSettings = useCallback(
    (partial: Partial<WordbookSettings>) => {
      updateState((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...partial },
      }));
    },
    [updateState]
  );

  const importStateJson = useCallback(
    (rawJson: string): boolean => {
      try {
        const parsed = JSON.parse(rawJson) as Partial<WordbookState>;
        if (!parsed || typeof parsed !== "object") return false;
        updateState((prev) => ({
          ...prev,
          ...parsed,
          settings: {
            ...prev.settings,
            ...(parsed.settings ?? {}),
          },
        }));
        return true;
      } catch {
        return false;
      }
    },
    [updateState]
  );

  const [nowTs, setNowTs] = useState<number>(0);

  useEffect(() => {
    setNowTs(Date.now());
  }, [state.progressByRank, state.dailyActivity]);

  const learnedRanks = useMemo(() => {
    const set = new Set<number>();
    for (const [rank, p] of Object.entries(state.progressByRank)) {
      if (p.status === "learned") set.add(Number(rank));
    }
    return set;
  }, [state.progressByRank]);

  const revisionRanks = useMemo(() => {
    const list: number[] = [];
    for (const [rank, p] of Object.entries(state.progressByRank)) {
      if (
        p.status === "revision" ||
        (nowTs > 0 && new Date(p.nextReviewAt).getTime() <= nowTs)
      ) {
        list.push(Number(rank));
      }
    }
    return list.sort((a, b) => a - b);
  }, [state.progressByRank, nowTs]);

  const bookmarkSet = useMemo(() => new Set(state.bookmarks), [state.bookmarks]);

  const streaks = useMemo(() => {
    if (!hydrated || nowTs === 0) {
      return { currentStreak: 0, longestStreak: 0, todayCount: 0 };
    }
    return computeStreaks(state.dailyActivity);
  }, [state.dailyActivity, hydrated, nowTs]);

  return {
    state,
    hydrated,
    nowTs,
    learnedSet: learnedRanks,
    learnedCount: learnedRanks.size,
    revisionRanks,
    bookmarkSet,
    streaks,
    recordReview,
    setWordStatus,
    toggleLearned,
    toggleBookmark,
    toggleBookPageBookmark,
    toggleHighlightedRank,
    saveWordNote,
    toggleWordCollection,
    setLastReaderPageIndex,
    recordQuizAttempt,
    updateSettings,
    importStateJson,
  };
}

/**
 * Backwards-compatible wrapper used by existing cards & sidebar.
 */
export function useMemorizedVocabs() {
  const {
    learnedSet,
    learnedCount,
    toggleLearned,
    setWordStatus,
  } = useWordbookStore();

  const markMemorized = useCallback(
    (rank: number, value: boolean) => {
      setWordStatus(rank, value ? "learned" : "new");
    },
    [setWordStatus]
  );

  return {
    memorizedSet: learnedSet,
    memorizedCount: learnedCount,
    toggleMemorized: toggleLearned,
    markMemorized,
  };
}
