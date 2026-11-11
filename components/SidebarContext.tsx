"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { Chapter } from "@/types";

interface BookContextInfo {
  bookNum: number;
  title: string;
  hinglishTitle?: string;
  chapters: Chapter[];
}

interface SidebarContextType {
  bookContext: BookContextInfo | null;
  setBookContext: (info: BookContextInfo | null) => void;
  clearBookContext: (bookNum: number) => void;
  activeChapterNum: number | null;
  setActiveChapterNum: (num: number | null) => void;
  mobileDrawerOpen: boolean;
  setMobileDrawerOpen: (open: boolean) => void;
  toggleMobileDrawer: () => void;
  desktopCollapsed: boolean;
  setDesktopCollapsed: (collapsed: boolean) => void;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [bookContext, setBookContextState] = useState<BookContextInfo | null>(null);
  const [activeChapterNum, setActiveChapterNum] = useState<number | null>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);

  const setBookContext = useCallback((info: BookContextInfo | null) => {
    setBookContextState(info);
    if (!info) {
      setActiveChapterNum(null);
    } else if (info.chapters.length > 0) {
      setActiveChapterNum((prev) => prev ?? info.chapters[0].num);
    }
  }, []);

  const clearBookContext = useCallback((bookNum: number) => {
    setBookContextState((prev) => {
      if (prev && prev.bookNum === bookNum) {
        return null;
      }
      return prev;
    });
  }, []);

  const toggleMobileDrawer = useCallback(() => {
    setMobileDrawerOpen((prev) => !prev);
  }, []);

  return (
    <SidebarContext.Provider
      value={{
        bookContext,
        setBookContext,
        clearBookContext,
        activeChapterNum,
        setActiveChapterNum,
        mobileDrawerOpen,
        setMobileDrawerOpen,
        toggleMobileDrawer,
        desktopCollapsed,
        setDesktopCollapsed,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const ctx = useContext(SidebarContext);
  if (!ctx) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return ctx;
}

