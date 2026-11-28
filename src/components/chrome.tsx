"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePrefs } from "./prefs";

const NAV = [
  { href: "/", key: "navTracks", match: (p: string) => p === "/" || p.startsWith("/stack") },
  { href: "/problems", key: "navProblems", match: (p: string) => p.startsWith("/problems") },
  { href: "/cheatsheets", key: "navCheats", match: (p: string) => p.startsWith("/cheatsheets") },
  { href: "/drill", key: "navDrill", match: (p: string) => p.startsWith("/drill") },
] as const;

export function Header() {
  const { t, lang, setLang, theme, setTheme } = usePrefs();
  const path = usePathname();
  return (
    <header className="no-print sticky top-0 z-20 border-b border-rule bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-[60px] max-w-[1180px] items-center gap-4 px-5 sm:gap-7 sm:px-7">
        <Link href="/" className="flex items-center gap-2 text-[17px] font-semibold tracking-tight">
          <span className="grid size-7 place-items-center rounded-lg bg-accent font-mono text-[13px] text-accent-ink">{"</>"}</span>
          <span className="hidden sm:inline">Fieldnotes</span>
        </Link>
        <nav className="flex flex-1 gap-1 overflow-x-auto [scrollbar-width:none]">
          {NAV.map((n) => {
            const on = n.match(path);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[14px] font-medium transition-colors ${
                  on ? "bg-accent-soft text-accent" : "text-ink-2 hover:bg-rule-2 hover:text-ink"
                }`}
              >
                {t(n.key)}
              </Link>
            );
          })}
        </nav>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "th" : "en")}
            aria-label="Switch language / เปลี่ยนภาษา"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-rule bg-paper px-3 text-[12.5px] font-semibold text-ink-2 hover:border-muted"
          >
            <span className={lang === "en" ? "text-accent" : "opacity-45"}>EN</span>
            <span className="opacity-30">/</span>
            <span className={lang === "th" ? "text-accent" : "opacity-45"}>TH</span>
          </button>
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-rule bg-paper text-ink-2 hover:border-muted hover:text-ink"
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-[15px]" aria-hidden>
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-[15px]" aria-hidden>
                <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const { t, resetProgress } = usePrefs();
  return (
    <footer className="no-print border-t border-rule">
      <div className="mx-auto flex max-w-[1180px] flex-wrap justify-between gap-4 px-5 pb-10 pt-6 text-[13px] text-muted sm:px-7">
        <span>
          <span className="font-semibold text-ink-2">Fieldnotes</span> · {t("footer")}
        </span>
        <button
          type="button"
          className="underline underline-offset-4 hover:text-bad"
          onClick={() => {
            if (confirm(t("resetProgressConfirm"))) resetProgress();
          }}
        >
          {t("resetProgress")}
        </button>
      </div>
    </footer>
  );
}
