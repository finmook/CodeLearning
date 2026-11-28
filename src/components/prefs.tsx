"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { L, Lang } from "@/content/types";
import { UI, type UIKey } from "@/lib/i18n";

type Theme = "light" | "dark";

export type Progress = {
  lessons: Record<string, true>;
  quiz: Record<string, { best: number; total: number }>;
  solved: Record<string, true>;
  answered: number;
  last?: string;
};

const EMPTY: Progress = { lessons: {}, quiz: {}, solved: {}, answered: 0 };

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  progress: Progress;
  update: (fn: (p: Progress) => Progress) => void;
  resetProgress: () => void;
  /** pick the current language from a bilingual value */
  tr: (v: L | string | undefined) => string;
  /** UI string with {var} interpolation */
  t: (key: UIKey, vars?: Record<string, string | number>) => string;
};

const PrefsContext = createContext<Ctx | null>(null);

const read = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem("fn:" + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key: string, v: unknown) => {
  try {
    localStorage.setItem("fn:" + key, JSON.stringify(v));
  } catch {}
};

export function PrefsProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setThemeState] = useState<Theme>("light");
  const [progress, setProgress] = useState<Progress>(EMPTY);

  // Load saved preferences once, after hydration.
  useEffect(() => {
    const savedLang = read<Lang | null>("lang", null);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from localStorage after hydration
    setLangState(savedLang ?? (navigator.language.toLowerCase().startsWith("th") ? "th" : "en"));
    setThemeState((document.documentElement.dataset.theme as Theme) || "light");
    setProgress({ ...EMPTY, ...read<Progress>("progress", EMPTY) });
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    write("lang", l);
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    document.documentElement.dataset.theme = t;
    write("theme", t);
  }, []);

  const update = useCallback((fn: (p: Progress) => Progress) => {
    setProgress((prev) => {
      const next = fn(prev);
      write("progress", next);
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(EMPTY);
    write("progress", EMPTY);
  }, []);

  const value = useMemo<Ctx>(() => {
    const tr = (v: L | string | undefined) => (v == null ? "" : typeof v === "string" ? v : v[lang] || v.en);
    const t = (key: UIKey, vars?: Record<string, string | number>) => {
      let s = tr(UI[key]);
      if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
      return s;
    };
    return { lang, setLang, theme, setTheme, progress, update, resetProgress, tr, t };
  }, [lang, setLang, theme, setTheme, progress, update, resetProgress]);

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export function usePrefs() {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error("usePrefs must be used inside <PrefsProvider>");
  return ctx;
}
