"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { VocabWord } from "@/types";
import {
  getTodayDateKey,
  useHadishLang,
  useWordbookStore,
} from "@/lib/useVocabPreferences";
import { VOCAB_TARGET_TOTAL } from "@/lib/vocabs";

export default function VocabProgressClient({ words }: { words: VocabWord[] }) {
  const { isUrdu } = useHadishLang();
  const {
    state,
    hydrated,
    nowTs,
    learnedCount,
    revisionRanks,
    streaks,
    updateSettings,
    importStateJson,
  } = useWordbookStore();

  const [importText, setImportText] = useState("");
  const [importMsg, setImportMsg] = useState<string>("");
  const [showAll600Grid, setShowAll600Grid] = useState(false);

  const wordMap = useMemo(() => {
    const map = new Map<number, VocabWord>();
    for (const w of words) map.set(w.rank, w);
    return map;
  }, [words]);

  const learningCount = useMemo(() => {
    return Object.values(state.progressByRank).filter((p) => p.status === "learning").length;
  }, [state.progressByRank]);

  const last7Days = useMemo(() => {
    if (!hydrated || nowTs === 0) return [];
    const arr: { key: string; label: string; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(nowTs);
      d.setDate(d.getDate() - i);
      const key = getTodayDateKey(d);
      arr.push({
        key,
        label: d.toLocaleDateString(undefined, { weekday: "short" }),
        count: state.dailyActivity[key] ?? 0,
      });
    }
    return arr;
  }, [state.dailyActivity, hydrated, nowTs]);

  const maxDaily = Math.max(1, ...last7Days.map((d) => d.count));

  const gridCount = showAll600Grid ? words.length : Math.min(120, words.length);
  const gridSlots = useMemo(() => Array.from({ length: gridCount }, (_, i) => i + 1), [gridCount]);

  const handleExportProgress = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `quranic-wordbook-progress-${getTodayDateKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportProgress = () => {
    if (!importText.trim()) return;
    const ok = importStateJson(importText);
    setImportMsg(
      ok
        ? isUrdu
          ? "✓ Progress kamyabi se import ho gaya!"
          : "✓ Progress restored successfully!"
        : isUrdu
        ? "✗ Galat JSON format. Dubara check karein."
        : "✗ Invalid JSON format."
    );
    if (ok) setImportText("");
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <nav className="flex flex-wrap items-center gap-2 text-mint-sm text-[#5E3B28]" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-[#0000EE] px-1">Home</Link>
        <span>/</span>
        <Link href="/quranic-vocabs" className="hover:text-[#0000EE] px-1">Quranic Vocabs</Link>
        <span>/</span>
        <span className="text-[#000000] font-semibold">
          {isUrdu ? "Learning Progress & Settings" : "Progress & Settings"}
        </span>
      </nav>

      {/* Summary Stats */}
      <header className="rounded-[20px] bg-[#53542F] text-[#F9F2EA] p-6 space-y-5">
        <div>
          <h1 className="font-serif-mint text-3xl text-[#FFFFFF] font-normal">
            {isUrdu ? "Aapki Learning Progress" : "Learning Progress Dashboard"}
          </h1>
          <p className="text-mint-sm text-[#F9F2EA]/85 mt-1">
            {isUrdu
              ? `Poore ${words.length} tasdeeq-shuda Quranic alfaaz 12 aasaan chapters mein live hain.`
              : `All ${words.length} corpus-verified words are live across 12 guided chapters.`}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-[14px] bg-[#6C6E3D] border border-[#F9F2EA]/20 p-4">
            <div className="font-serif-mint text-3xl font-bold text-[#FFFFFF]">
              {learnedCount}
            </div>
            <div className="text-mint-xs text-[#F9F2EA]/85 mt-0.5">
              {isUrdu ? "Yaad Ho Gaye (Learned)" : "Words Learned"}
            </div>
          </div>
          <div className="rounded-[14px] bg-[#6C6E3D] border border-[#F9F2EA]/20 p-4">
            <div className="font-serif-mint text-3xl font-bold text-[#FFFFFF]">
              {learningCount} / {revisionRanks.length}
            </div>
            <div className="text-mint-xs text-[#F9F2EA]/85 mt-0.5">
              {isUrdu ? "Learning / Revision Due" : "Learning / Revision Due"}
            </div>
          </div>
          <div className="rounded-[14px] bg-[#6C6E3D] border border-[#F9F2EA]/20 p-4">
            <div className="font-serif-mint text-3xl font-bold text-[#FFFFFF]">
              {streaks.currentStreak}d
            </div>
            <div className="text-mint-xs text-[#F9F2EA]/85 mt-0.5">
              {isUrdu ? `Current Streak (Best: ${streaks.longestStreak}d)` : `Streak (Best: ${streaks.longestStreak}d)`}
            </div>
          </div>
          <div className="rounded-[14px] bg-[#6C6E3D] border border-[#F9F2EA]/20 p-4">
            <div className="font-serif-mint text-3xl font-bold text-[#FFFFFF]">
              {Math.round((learnedCount / words.length) * 100)}%
            </div>
            <div className="text-mint-xs text-[#F9F2EA]/85 mt-0.5">
              {isUrdu ? "Total Completion" : "Overall Completion"}
            </div>
          </div>
        </div>
      </header>

      {/* Weekly Activity Chart */}
      <section className="rounded-[20px] bg-[#FFFFFF] border border-[#53542F]/20 p-6 space-y-4">
        <h2 className="font-serif-mint text-2xl text-[#000000]">
          {isUrdu ? "Pichhle 7 Dinon ki Activity" : "Weekly Learning Activity"}
        </h2>
        <div className="grid grid-cols-7 gap-2 items-end h-32 pt-4">
          {last7Days.map((day) => {
            const heightPct = day.count === 0 ? 6 : Math.max(18, Math.round((day.count / maxDaily) * 100));
            return (
              <div key={day.key} className="flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[11px] font-semibold text-[#53542F] tabular-nums">
                  {day.count}
                </span>
                <div
                  className={`w-full max-w-[36px] rounded-t-[8px] transition-all ${
                    day.count > 0 ? "bg-[#53542F]" : "bg-[#F9F2EA] border border-[#53542F]/15"
                  }`}
                  style={{ height: `${heightPct}%` }}
                />
                <span className="text-[11px] text-[#5E3B28]">{day.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Visual 600-Word Progress Matrix */}
      <section className="rounded-[20px] bg-[#FFFFFF] border border-[#53542F]/20 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif-mint text-2xl text-[#000000]">
              {showAll600Grid ? "Full 600-Word Progress Grid" : "First 120 Words Overview Grid"}
            </h2>
            <p className="text-mint-xs text-[#5E3B28]">
              {isUrdu
                ? "Kisi bhi number par click karke uska Word Detail kholein."
                : "Click any word number to open its dedicated study page."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAll600Grid((p) => !p)}
            className="rounded-[999px] bg-[#F9F2EA] border border-[#53542F]/25 px-3.5 py-1.5 text-mint-xs font-semibold text-[#53542F] cursor-pointer"
          >
            {showAll600Grid ? "Show Compact View (120)" : "Show All 600 Words Grid"}
          </button>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 text-[11px] text-[#5E3B28]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-[4px] bg-[#53542F]" /> Learned
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-[4px] bg-[#6C6E3D]/40 border border-[#53542F]" /> Learning
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-[4px] bg-[#B89352]/40 border border-[#B89352]" /> Needs Revision
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-[4px] bg-[#F9F2EA] border border-[#53542F]/20" /> Not Started
          </span>
          {showAll600Grid && (
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-[4px] bg-[#000000]/5 border border-dashed border-[#53542F]/20" /> Upcoming (101–600)
            </span>
          )}
        </div>

        <div className="grid grid-cols-10 sm:grid-cols-15 md:grid-cols-20 gap-1.5">
          {gridSlots.map((rank) => {
            const exists = wordMap.has(rank);
            if (!exists) {
              return (
                <div
                  key={rank}
                  title={`#${rank} (Upcoming verified dataset)`}
                  className="h-7 rounded-[6px] border border-dashed border-[#53542F]/15 bg-[#000000]/[0.02] flex items-center justify-center text-[10px] text-[#5E3B28]/45"
                >
                  {rank}
                </div>
              );
            }

            const status = state.progressByRank[rank]?.status ?? "new";
            const cellStyle =
              status === "learned"
                ? "bg-[#53542F] text-[#F9F2EA] border-[#53542F]"
                : status === "revision"
                ? "bg-[#B89352]/35 text-[#5E3B28] border-[#B89352]"
                : status === "learning"
                ? "bg-[#6C6E3D]/30 text-[#53542F] border-[#53542F]"
                : "bg-[#F9F2EA] text-[#5E3B28] border-[#53542F]/20 hover:border-[#53542F]";

            return (
              <Link
                key={rank}
                href={`/quranic-vocabs/word/${rank}`}
                title={`#${rank} ${wordMap.get(rank)?.transliteration ?? ""}`}
                className={`h-7 rounded-[6px] border flex items-center justify-center text-[10px] font-semibold tabular-nums transition-colors ${cellStyle}`}
              >
                {rank}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Quiz Attempts */}
      {state.quizAttempts.length > 0 && (
        <section className="rounded-[20px] bg-[#FFFFFF] border border-[#53542F]/20 p-6 space-y-3">
          <h2 className="font-serif-mint text-2xl text-[#000000]">
            {isUrdu ? "Haaliya Quiz Results" : "Recent Quiz History"}
          </h2>
          <div className="space-y-2">
            {state.quizAttempts.slice(0, 8).map((q) => (
              <div
                key={q.id}
                className="flex items-center justify-between rounded-[10px] bg-[#F9F2EA]/60 px-3.5 py-2 text-mint-xs"
              >
                <span className="font-semibold text-[#53542F]">
                  {q.mode} &bull; {new Date(q.date).toLocaleDateString()}
                </span>
                <span className="font-bold text-[#000000] tabular-nums">
                  {q.score} / {q.total} ({Math.round((q.score / q.total) * 100)}%)
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* User Settings & Data Export/Import */}
      <section className="rounded-[20px] bg-[#F9F2EA] border border-[#53542F]/20 p-6 space-y-5">
        <h2 className="font-serif-mint text-2xl text-[#000000]">
          {isUrdu ? "Settings aur Data Backup" : "Preferences & Data Export / Import"}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-mint-sm">
          <div className="space-y-1.5">
            <label className="font-semibold text-[#53542F] block">
              {isUrdu ? "Daily Goal (Rozana Alfaaz)" : "Daily Learning Goal"}
            </label>
            <select
              value={state.settings.dailyGoal}
              onChange={(e) => updateSettings({ dailyGoal: Number(e.target.value) })}
              className="w-full rounded-[10px] border border-[#53542F]/25 bg-[#FFFFFF] px-3 py-2 text-[#000000]"
            >
              <option value={3}>3 words / day</option>
              <option value={5}>5 words / day</option>
              <option value={10}>10 words / day</option>
              <option value={15}>15 words / day</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-[#53542F] block">
              {isUrdu ? "Arabic Font Size (Reader)" : "Book Reader Arabic Font Size"}
            </label>
            <select
              value={state.settings.arabicFontScale}
              onChange={(e) =>
                updateSettings({
                  arabicFontScale: e.target.value as "md" | "lg" | "xl",
                })
              }
              className="w-full rounded-[10px] border border-[#53542F]/25 bg-[#FFFFFF] px-3 py-2 text-[#000000]"
            >
              <option value="md">Standard (Medium)</option>
              <option value="lg">Comfortable (Large)</option>
              <option value="xl">Extra Large</option>
            </select>
          </div>
        </div>

        <div className="pt-3 border-t border-[#53542F]/15 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleExportProgress}
              className="rounded-[999px] bg-[#53542F] hover:bg-[#6C6E3D] text-[#F9F2EA] text-mint-xs font-semibold px-4 py-2 cursor-pointer"
            >
              ⬇ {isUrdu ? "Apna Progress JSON Export Karein" : "Export Progress JSON"}
            </button>
          </div>

          <div className="space-y-2">
            <label className="text-mint-xs font-semibold text-[#5E3B28] block">
              {isUrdu
                ? "Backup JSON Import Karein (Optional):"
                : "Restore Progress from Backup JSON (Optional):"}
            </label>
            <textarea
              rows={2}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder='{"progressByRank": ...}'
              className="w-full rounded-[10px] border border-[#53542F]/20 bg-[#FFFFFF] p-2.5 text-mint-xs text-[#000000]"
            />
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleImportProgress}
                className="rounded-[999px] bg-[#FFFFFF] border border-[#53542F]/25 text-[#53542F] text-mint-xs font-semibold px-4 py-1.5 cursor-pointer"
              >
                Import Backup JSON
              </button>
              {importMsg && <span className="text-mint-xs font-semibold text-[#53542F]">{importMsg}</span>}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
