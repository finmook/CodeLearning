"use client";

import { useState } from "react";
import { stacks, type CheatSection, type Stack } from "@/content";
import { highlight } from "@/lib/highlight";
import { usePrefs } from "./prefs";
import { Eyebrow, Rich, StackMark } from "./ui";

const matches = (q: string, row: CheatSection["rows"][number]) => {
  if (!q) return true;
  const hay = (row[0] + " " + row[1].en + " " + row[1].th).toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .every((w) => hay.includes(w));
};

function Sections({ stack, query }: { stack: Stack; query: string }) {
  const { tr } = usePrefs();
  const lang = stack.lang === "dockerfile" || stack.lang === "yaml" ? "bash" : stack.lang;
  const visible = stack.cheat
    .map((sec, i) => ({ sec, i, rows: sec.rows.filter((r) => matches(query, r)) }))
    .filter((x) => x.rows.length);
  if (!visible.length) return null;
  return (
    <div className="gap-5 [column-width:440px] print:columns-2">
      {visible.map(({ sec, i, rows }) => (
        <section key={i} className="card mb-5 break-inside-avoid p-5">
          <h3 className="flex items-center justify-between pb-2 text-[17px] font-semibold tracking-tight">
            {tr(sec.title)}
            <span className="rounded-full bg-rule-2 px-2 text-[11.5px] font-medium text-muted">{rows.length}</span>
          </h3>
          {rows.map(([code, note], j) => (
            <div key={j} className="grid grid-cols-1 items-start gap-1 border-t border-rule-2 py-2.5 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] sm:gap-4">
              <pre
                className="whitespace-pre-wrap break-words font-mono text-[12.5px] leading-[1.6] text-code-ink print:text-[10.5px]"
                dangerouslySetInnerHTML={{ __html: highlight(code, lang) }}
              />
              <div className="text-[13.5px] leading-normal text-ink-2 print:text-[11px]">
                <Rich text={note} />
              </div>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

function Tools({ query, setQuery, placeholder }: { query: string; setQuery: (s: string) => void; placeholder: string }) {
  const { t } = usePrefs();
  return (
    <div className="no-print mb-8 flex items-center gap-2.5">
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-full max-w-[460px] rounded-xl border border-rule bg-paper px-4 py-2.5 shadow-card text-[14.5px] text-ink outline-none placeholder:text-muted focus:border-accent focus:ring-4 focus:ring-accent/15"
      />
      <button type="button" className="btn btn-ghost" onClick={() => window.print()}>
        {t("print")}
      </button>
    </div>
  );
}

export function CheatSheet({ id }: { id: string }) {
  const { t } = usePrefs();
  const [query, setQuery] = useState("");
  const stack = stacks.find((s) => s.id === id)!;
  const any = stack.cheat.some((s) => s.rows.some((r) => matches(query, r)));
  return (
    <div className="pb-24 pt-9">
      <Tools query={query} setQuery={setQuery} placeholder={t("cheatSearch")} />
      <Sections stack={stack} query={query} />
      {!any && <p className="italic text-muted">{t("noMatch")}</p>}
    </div>
  );
}

export function AllCheatSheets() {
  const { t } = usePrefs();
  const [query, setQuery] = useState("");
  const shown = stacks.filter((s) => s.cheat.some((sec) => sec.rows.some((r) => matches(query, r))));
  return (
    <div className="mx-auto max-w-[1180px] px-5 pb-24 pt-12 sm:px-7">
      <Eyebrow>{stacks.length} sheets</Eyebrow>
      <h1 className="display mb-2 mt-2 text-[clamp(32px,4.4vw,46px)]">{t("cheatsTitle")}</h1>
      <p className="no-print mb-7 max-w-[42em] text-ink-2">{t("cheatsSub")}</p>
      <nav className="no-print mb-6 flex flex-wrap gap-x-5 gap-y-1.5 text-[14px]">
        {stacks.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="text-muted hover:text-accent">
            {s.name}
          </a>
        ))}
      </nav>
      <Tools query={query} setQuery={setQuery} placeholder={t("cheatSearchAll")} />
      {shown.map((s) => (
        <div key={s.id} id={s.id} className="scroll-mt-20 pt-6">
          <h2 className="display mb-5 flex items-center gap-3 pt-6 text-[26px]"><StackMark id={s.id} size={38} />{s.name}</h2>
          <Sections stack={s} query={query} />
        </div>
      ))}
      {!shown.length && <p className="italic text-muted">{t("noMatch")}</p>}
    </div>
  );
}
