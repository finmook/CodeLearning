"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { problems, sqlProblems, type Problem, type SqlProblem } from "@/content";
import { normalise, runTests, type RunOutcome } from "@/lib/runner";
import { compareTables, display, type Table } from "@/lib/sqlcore";
import { runSql, type SqlOutcome } from "@/lib/sqlrunner";
import { sourceFor, type RunLang } from "@/lib/tsgen";
import { usePrefs } from "./prefs";
import { useRememberPage } from "./stack";
import { Code, Eyebrow, Rich } from "./ui";

const diffColor = { Easy: "text-ok", Medium: "text-warn", Hard: "text-bad" } as const;
const show = (v: unknown) => JSON.stringify(v);

/* ---------------- list ---------------- */
export function ProblemList() {
  const { t, progress } = usePrefs();
  const router = useRouter();
  const patterns = [...new Set(problems.map((p) => p.pattern))];
  const [filter, setFilter] = useState<string | null>(null);
  const list = problems.filter((p) => !filter || p.pattern === filter);
  const solved = problems.filter((p) => progress.solved[p.id]).length;

  return (
    <div className="mx-auto max-w-[1180px] px-5 pb-24 pt-12 sm:px-7">
      <Eyebrow>{t("solvedN", { a: solved, b: problems.length })}</Eyebrow>
      <h1 className="display mb-2 mt-2 text-[clamp(32px,4.4vw,46px)]">{t("problemsTitle")}</h1>
      <p className="mb-5 max-w-[42em] text-ink-2">{t("problemsSub")}</p>
      <Tabs active="algo" />

      <div className="mb-5 flex flex-wrap gap-1.5">
        {[null, ...patterns].map((p) => (
          <button
            key={p ?? "all"}
            type="button"
            onClick={() => setFilter(p)}
            className={`rounded-full border px-3.5 py-1.5 text-[13.5px] font-medium transition ${
              filter === p ? "border-accent bg-accent text-accent-ink" : "border-rule bg-paper text-ink-2 hover:border-muted"
            }`}
          >
            {p ?? t("all")}
          </button>
        ))}
      </div>

      <div className="card overflow-hidden"><table className="w-full border-collapse">
        <thead>
          <tr className="text-left">
            {["#", t("colProblem"), t("colPattern"), t("colLevel"), ""].map((h, i) => (
              <th key={i} className={`border-b border-rule bg-rule-2/50 px-4 py-3 text-[12px] font-semibold uppercase tracking-wide text-muted ${i === 2 ? "hidden sm:table-cell" : ""}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {list.map((p) => (
            <tr key={p.id} onClick={() => router.push(`/problems/${p.id}`)} className="cursor-pointer transition-colors hover:bg-paper">
              <td className="w-12 border-b border-rule-2 px-4 py-3.5 font-mono text-[12.5px] text-muted">
                {String(problems.indexOf(p) + 1).padStart(2, "0")}
              </td>
              <td className="border-b border-rule-2 px-4 py-3.5">
                <Link href={`/problems/${p.id}`} className="text-[16px] hover:text-accent" onClick={(e) => e.stopPropagation()}>
                  {p.title}
                </Link>
              </td>
              <td className="hidden border-b border-rule-2 px-4 py-3.5 text-[14px] text-ink-2 sm:table-cell">{p.pattern}</td>
              <td className={`border-b border-rule-2 px-4 py-3.5 font-mono text-[12px] ${diffColor[p.difficulty]}`}>{p.difficulty}</td>
              <td className="w-8 border-b border-rule-2 px-4 py-3.5 text-center text-ok">{progress.solved[p.id] ? "✓" : ""}</td>
            </tr>
          ))}
        </tbody>
      </table></div>
    </div>
  );
}

/* ---------------- tabs ---------------- */
function Tabs({ active }: { active: "algo" | "sql" }) {
  const { t } = usePrefs();
  const tabs = [
    { id: "algo", href: "/problems", label: `${t("tabAlgo")} · ${problems.length}` },
    { id: "sql", href: "/problems/sql", label: `${t("tabSql")} · ${sqlProblems.length}` },
  ] as const;
  return (
    <div className="mb-6 inline-flex overflow-hidden rounded-xl border border-rule">
      {tabs.map((tab, i) => (
        <Link
          key={tab.id}
          href={tab.href}
          className={`px-4 py-2 text-[14px] font-medium ${i > 0 ? "border-l border-rule" : ""} ${
            active === tab.id ? "bg-accent text-accent-ink" : "bg-paper text-ink-2 hover:text-ink"
          }`}
        >
          {tab.label}
        </Link>
      ))}
    </div>
  );
}

/* ---------------- timer ---------------- */
function Timer() {
  const { t } = usePrefs();
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");
  return (
    <div className="inline-flex items-center gap-2 font-mono text-[14px] text-ink-2">
      <span className="text-[11px] uppercase tracking-[0.12em] text-muted">{t("timer")}</span>
      <span className={`tabular-nums ${running ? "text-accent" : ""} ${elapsed >= 45 * 60 ? "text-bad" : ""}`}>
        {mm}:{ss}
      </span>
      <button type="button" onClick={() => setRunning(!running)} className="rounded-xl border border-rule px-2 py-0.5 text-[11px] text-muted hover:border-ink hover:text-ink">
        {running ? "❚❚" : "▶"}
      </button>
      <button
        type="button"
        onClick={() => {
          setRunning(false);
          setElapsed(0);
        }}
        className="rounded-xl border border-rule px-2 py-0.5 text-[11px] text-muted hover:border-ink hover:text-ink"
      >
        ↺
      </button>
    </div>
  );
}

/* ---------------- editor ---------------- */
function Editor({ value, onChange, onRun }: { value: string; onChange: (s: string) => void; onRun: () => void }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const gutter = useRef<HTMLDivElement>(null);
  const lines = value.split("\n").length;

  const edit = (insert: string, from: number, to: number, caret: number) => {
    const ta = ref.current!;
    onChange(value.slice(0, from) + insert + value.slice(to));
    requestAnimationFrame(() => {
      ta.selectionStart = ta.selectionEnd = caret;
    });
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const ta = e.currentTarget;
    const { selectionStart: s, selectionEnd: end } = ta;
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      onRun();
    } else if (e.key === "Tab") {
      e.preventDefault();
      if (e.shiftKey) {
        const lineStart = value.lastIndexOf("\n", s - 1) + 1;
        const m = value.slice(lineStart).match(/^ {1,4}/);
        if (m) edit("", lineStart, lineStart + m[0].length, Math.max(lineStart, s - m[0].length));
      } else edit("    ", s, end, s + 4);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const lineStart = value.lastIndexOf("\n", s - 1) + 1;
      const line = value.slice(lineStart, s);
      let indent = line.match(/^\s*/)![0];
      if (/[:{[(]\s*$/.test(line)) indent += "    ";
      edit("\n" + indent, s, end, s + 1 + indent.length);
    }
  };

  return (
    <div className="flex max-h-[62vh] min-h-[380px] overflow-hidden rounded-xl border border-rule bg-code shadow-card">
      <div ref={gutter} aria-hidden className="select-none overflow-hidden whitespace-pre py-3.5 pl-3.5 pr-2.5 text-right font-mono text-[13.5px] leading-[1.65] text-[var(--tok-com)]">
        {Array.from({ length: lines }, (_, i) => i + 1).join("\n")}
      </div>
      <textarea
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        onScroll={(e) => {
          if (gutter.current) gutter.current.scrollTop = e.currentTarget.scrollTop;
        }}
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        aria-label="Code editor"
        className="min-w-0 flex-1 resize-none overflow-auto whitespace-pre bg-transparent py-3.5 pl-1 pr-4 font-mono text-[13.5px] leading-[1.65] text-code-ink outline-none [tab-size:4]"
      />
    </div>
  );
}

/* ---------------- workspace ---------------- */
type Lang = RunLang;
const LANGS: { id: Lang; label: string }[] = [
  { id: "js", label: "JavaScript" },
  { id: "ts", label: "TypeScript" },
  { id: "py", label: "Python" },
];
const storeKey = (id: string, lang: Lang) => `fn:code:${id}:${lang}`;

export function ProblemWorkspace({ id }: { id: string }) {
  const p = problems.find((x) => x.id === id) as Problem;
  const { t, update } = usePrefs();
  useRememberPage();
  const [lang, setLang] = useState<Lang>("js");
  const [code, setCode] = useState(p.js.starter);
  const [status, setStatus] = useState<"idle" | "loading-py" | "running">("idle");
  const [outcome, setOutcome] = useState<RunOutcome | null>(null);

  // restore language preference and saved code after hydration
  useEffect(() => {
    const l = (localStorage.getItem("fn:plang") as Lang) || "js";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from localStorage after hydration
    setLang(l);
    setCode(localStorage.getItem(storeKey(id, l)) ?? sourceFor(p, l).starter);
  }, [id, p]);

  const changeCode = (s: string) => {
    setCode(s);
    localStorage.setItem(storeKey(id, lang), s);
  };

  const switchLang = (l: Lang) => {
    setLang(l);
    localStorage.setItem("fn:plang", l);
    setCode(localStorage.getItem(storeKey(id, l)) ?? sourceFor(p, l).starter);
    setOutcome(null);
  };

  const run = useCallback(async () => {
    if (status !== "idle") return;
    setOutcome(null);
    setStatus(lang === "py" ? "loading-py" : "running");
    const r = await runTests(p, lang, code, () => setStatus("running"));
    setStatus("idle");
    setOutcome(r);
    if (r.kind === "done" && r.results.every((x, i) => x.ok && normalise(x.value, p.compare) === normalise(p.tests[i].expected, p.compare))) {
      update((pr) => ({ ...pr, solved: { ...pr.solved, [id]: true } }));
    }
  }, [status, lang, code, p, id, update]);

  const passed =
    outcome?.kind === "done"
      ? outcome.results.filter((x, i) => x.ok && normalise(x.value, p.compare) === normalise(p.tests[i].expected, p.compare)).length
      : 0;
  const argsText = (args: unknown[]) => p.params.map((name, i) => `${name} = ${show(args[i])}`).join(", ");

  return (
    <div className="mx-auto max-w-[1280px] px-5 sm:px-7">
      <div className="grid min-h-[calc(100vh-58px)] border-t border-rule lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        {/* statement */}
        <section className="pb-14 pt-7 lg:border-r lg:border-rule lg:pr-9">
          <Link href="/problems" className="eyebrow hover:!text-accent">← {t("backToProblems")}</Link>
          <h1 className="display mb-3 mt-4 text-[clamp(26px,3vw,32px)]">{p.title}</h1>
          <div className="mb-6 flex flex-wrap items-center gap-2.5">
            <span className={`font-mono text-[12px] ${diffColor[p.difficulty]}`}>{p.difficulty}</span>
            <span className="rounded-full border border-rule px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-muted">{p.pattern}</span>
          </div>
          <p className="text-ink-2"><Rich text={p.statement} /></p>

          <Eyebrow className="mb-2 mt-7">{t("examples")}</Eyebrow>
          {p.tests.slice(0, 2).map((tc, i) => (
            <div key={i} className="my-3 whitespace-pre-wrap break-words rounded-xl border border-rule bg-code px-4 py-3 font-mono text-[13px] leading-[1.7]">
              <b className="font-medium text-muted">{t("input")}:</b> {argsText(tc.args)}
              {"\n"}
              <b className="font-medium text-muted">{t("output")}:</b> {show(tc.expected)}
            </div>
          ))}

          <div className="mt-7">
            {p.hints.map((h, i) => (
              <details key={i} className="group border-t border-rule py-3.5">
                <summary className="flex cursor-pointer list-none justify-between font-medium [&::-webkit-details-marker]:hidden">
                  {t("hint", { n: i + 1 })}
                  <span className="font-mono text-muted group-open:hidden">+</span>
                  <span className="hidden font-mono text-muted group-open:inline">−</span>
                </summary>
                <p className="pt-2.5 text-ink-2"><Rich text={h} /></p>
              </details>
            ))}
            <details className="group border-y border-rule py-3.5">
              <summary className="flex cursor-pointer list-none justify-between font-medium [&::-webkit-details-marker]:hidden">
                {t("solution")}
                <span className="font-mono text-muted group-open:hidden">+</span>
                <span className="hidden font-mono text-muted group-open:inline">−</span>
              </summary>
              <div className="pt-2.5">
                <p className="mb-2 text-[14px] italic text-muted">{t("solutionWarn")}</p>
                <Code code={sourceFor(p, lang).solution} lang={lang} />
                <p className="text-[14px] text-ink-2">
                  <span className="eyebrow mr-2">{t("complexity")}</span>
                  <Rich text={p.complexity} />
                </p>
              </div>
            </details>
          </div>
          {lang === "py" && (
            <p className="mt-6 text-[13.5px] text-muted"><Rich text={t("lcNote")} /></p>
          )}
        </section>

        {/* editor + results */}
        <section className="flex min-w-0 flex-col gap-3.5 pb-14 pt-5 lg:pl-8">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="inline-flex overflow-hidden rounded-xl border border-rule">
              {LANGS.map(({ id: l, label }, i) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => switchLang(l)}
                  className={`px-3 py-1.5 font-mono text-[12.5px] font-medium ${i > 0 ? "border-l border-rule" : ""} ${
                    lang === l ? "bg-accent text-accent-ink" : "bg-paper text-muted hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <Timer />
          </div>

          <Editor value={code} onChange={changeCode} onRun={run} />

          <div className="flex items-center gap-2">
            <button type="button" className="btn" onClick={run} disabled={status !== "idle"}>
              {status === "idle" ? `${t("run")} ▸` : t("running")}
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                if (confirm(t("resetConfirm"))) changeCode(sourceFor(p, lang).starter);
              }}
            >
              {t("reset")}
            </button>
            <span className="ml-auto hidden text-[12.5px] text-muted sm:inline">{t("runHint")}</span>
          </div>

          <div className={`mt-1 px-5 pb-3 ${status === "idle" && !outcome ? "hidden" : "card"}`} aria-live="polite">
            {status === "loading-py" && <p className="py-3.5 text-[16px] font-semibold text-muted">{t("loadingPy")}</p>}
            {status === "running" && <p className="py-3.5 text-[16px] font-semibold text-muted">{t("running")}</p>}
            {status === "idle" && outcome?.kind === "error" && (
              <>
                <p className="py-3.5 text-[16px] font-semibold text-bad">Error</p>
                <pre className="max-h-48 overflow-auto whitespace-pre-wrap rounded-xl bg-bad-bg px-3.5 py-2.5 font-mono text-[12.5px] text-bad">{outcome.error}</pre>
              </>
            )}
            {status === "idle" && outcome?.kind === "done" && (
              <>
                <p className={`py-3.5 text-[16px] font-semibold ${passed === p.tests.length ? "text-ok" : "text-bad"}`}>
                  {passed === p.tests.length ? t("allPassed", { n: p.tests.length }) : t("somePassed", { a: passed, b: p.tests.length })}
                </p>
                {outcome.results.map((r, i) => {
                  const ok = r.ok && normalise(r.value, p.compare) === normalise(p.tests[i].expected, p.compare);
                  return (
                    <div key={i} className="grid grid-cols-[22px_1fr] gap-2 border-t border-rule-2 py-2.5 font-mono text-[12.5px] leading-relaxed">
                      <span className={ok ? "text-ok" : "text-bad"}>{ok ? "✓" : "✕"}</span>
                      <div className="min-w-0 text-muted">
                        <div className="break-all text-ink-2">{argsText(p.tests[i].args)}</div>
                        {!ok && (
                          <>
                            <div>
                              {t("expected")}: <span className="text-ink-2">{show(p.tests[i].expected)}</span>
                            </div>
                            <div>
                              {t("got")}: <span className="text-bad">{r.ok ? show(r.value) : r.error}</span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </>
            )}
            {outcome && outcome.logs.length > 0 && (
              <>
                <Eyebrow className="mb-1.5 mt-4">{t("consoleOut")}</Eyebrow>
                <pre className="max-h-44 overflow-auto whitespace-pre-wrap rounded-xl bg-code px-3.5 py-2.5 font-mono text-[12.5px] text-ink-2">{outcome.logs.join("\n")}</pre>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

/* ================= SQL practice ================= */
const sqlKey = (id: string) => `sql:${id}`;

export function SqlList() {
  const { t, progress } = usePrefs();
  const router = useRouter();
  const patterns = [...new Set(sqlProblems.map((p) => p.pattern))];
  const [filter, setFilter] = useState<string | null>(null);
  const list = sqlProblems.filter((p) => !filter || p.pattern === filter);
  const solved = sqlProblems.filter((p) => progress.solved[sqlKey(p.id)]).length;

  return (
    <div className="mx-auto max-w-[1180px] px-5 pb-24 pt-12 sm:px-7">
      <Eyebrow>{t("solvedN", { a: solved, b: sqlProblems.length })}</Eyebrow>
      <h1 className="display mb-2 mt-2 text-[clamp(32px,4.4vw,46px)]">{t("sqlTitle")}</h1>
      <p className="mb-5 max-w-[42em] text-ink-2">{t("sqlSub")}</p>
      <Tabs active="sql" />

      <div className="mb-5 flex flex-wrap gap-1.5">
        {[null, ...patterns].map((p) => (
          <button
            key={p ?? "all"}
            type="button"
            onClick={() => setFilter(p)}
            className={`rounded-full border px-3.5 py-1.5 text-[13.5px] font-medium transition ${
              filter === p ? "border-accent bg-accent text-accent-ink" : "border-rule bg-paper text-ink-2 hover:border-muted"
            }`}
          >
            {p ?? t("all")}
          </button>
        ))}
      </div>

      <div className="card overflow-hidden"><table className="w-full border-collapse">
        <thead>
          <tr className="text-left">
            {["#", t("colProblem"), t("colPattern"), t("colLevel"), ""].map((h, i) => (
              <th key={i} className={`border-b border-rule bg-rule-2/50 px-4 py-3 text-[12px] font-semibold uppercase tracking-wide text-muted ${i === 2 ? "hidden sm:table-cell" : ""}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {list.map((p) => (
            <tr key={p.id} onClick={() => router.push(`/problems/sql/${p.id}`)} className="cursor-pointer transition-colors hover:bg-paper">
              <td className="w-12 border-b border-rule-2 px-4 py-3.5 font-mono text-[12.5px] text-muted">
                {String(sqlProblems.indexOf(p) + 1).padStart(2, "0")}
              </td>
              <td className="border-b border-rule-2 px-4 py-3.5">
                <Link href={`/problems/sql/${p.id}`} className="text-[16px] hover:text-accent" onClick={(e) => e.stopPropagation()}>
                  {p.title}
                </Link>
              </td>
              <td className="hidden border-b border-rule-2 px-4 py-3.5 text-[14px] text-ink-2 sm:table-cell">{p.pattern}</td>
              <td className={`border-b border-rule-2 px-4 py-3.5 font-mono text-[12px] ${diffColor[p.difficulty]}`}>{p.difficulty}</td>
              <td className="w-8 border-b border-rule-2 px-4 py-3.5 text-center text-ok">{progress.solved[sqlKey(p.id)] ? "✓" : ""}</td>
            </tr>
          ))}
        </tbody>
      </table></div>
    </div>
  );
}

/** A small result grid, like psql output. */
function DataTable({ table, title, sub }: { table: Table; title?: string; sub?: string }) {
  const { t } = usePrefs();
  return (
    <div className="my-3">
      {title && (
        <div className="mb-1.5 font-mono text-[13px]">
          <span className="font-semibold text-ink">{title}</span>
          {sub && <span className="ml-2 text-muted">{sub}</span>}
        </div>
      )}
      <div className="overflow-x-auto rounded-xl border border-rule bg-code">
        <table className="w-full border-collapse font-mono text-[12.5px]">
          <thead>
            <tr>
              {table.columns.map((c, i) => (
                <th key={i} className="border-b border-rule px-3 py-1.5 text-left font-semibold text-ink-2">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.length === 0 && (
              <tr><td colSpan={table.columns.length || 1} className="px-3 py-1.5 italic text-muted">{t("noRows")}</td></tr>
            )}
            {table.rows.map((r, i) => (
              <tr key={i}>
                {r.map((v, j) => (
                  <td key={j} className={`border-t border-rule-2 px-3 py-1 ${v === null ? "italic text-muted" : "text-code-ink"}`}>{display(v)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const sqlCodeKey = (id: string) => `fn:sqlcode:${id}`;

export function SqlWorkspace({ id }: { id: string }) {
  const p = sqlProblems.find((x) => x.id === id) as SqlProblem;
  const { t, update } = usePrefs();
  useRememberPage();
  const starter = `${t("sqlStarter")}\nSELECT \n`;
  const [code, setCode] = useState(starter);
  const [status, setStatus] = useState<"idle" | "loading" | "running">("idle");
  const [outcome, setOutcome] = useState<SqlOutcome | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(sqlCodeKey(id));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from localStorage after hydration
    if (saved !== null) setCode(saved);
  }, [id]);

  const changeCode = (s: string) => {
    setCode(s);
    localStorage.setItem(sqlCodeKey(id), s);
  };

  const verdicts =
    outcome?.kind === "done"
      ? outcome.cases.map((c) => (c.got && c.expected ? compareTables(c.got, c.expected, !!p.ordered) : null))
      : [];
  const passed = verdicts.filter((v) => v?.ok).length;

  const run = useCallback(async () => {
    if (status !== "idle") return;
    setOutcome(null);
    setStatus("loading");
    const r = await runSql(p, code, () => setStatus("running"));
    setStatus("idle");
    setOutcome(r);
    if (r.kind === "done" && r.cases.every((c) => c.got && c.expected && compareTables(c.got, c.expected, !!p.ordered).ok)) {
      update((pr) => ({ ...pr, solved: { ...pr.solved, [sqlKey(id)]: true } }));
    }
  }, [status, code, p, id, update]);

  const example = p.datasets[0];
  const why = (c: (typeof verdicts)[number], i: number) => {
    if (!c || c.ok) return "";
    if (c.reason === "values" && p.ordered && outcome?.kind === "done") {
      const got = outcome.cases[i].got!, want = outcome.cases[i].expected!;
      if (compareTables(got, want, false).ok) return t("whyOrder");
    }
    return t(c.reason === "columns" ? "whyColumns" : c.reason === "count" ? "whyCount" : "whyValues");
  };

  return (
    <div className="mx-auto max-w-[1280px] px-5 sm:px-7">
      <div className="grid min-h-[calc(100vh-58px)] border-t border-rule lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        {/* statement */}
        <section className="pb-14 pt-7 lg:border-r lg:border-rule lg:pr-9">
          <Link href="/problems/sql" className="eyebrow hover:!text-accent">← {t("backToSql")}</Link>
          <h1 className="display mb-3 mt-4 text-[clamp(26px,3vw,32px)]">{p.title}</h1>
          <div className="mb-6 flex flex-wrap items-center gap-2.5">
            <span className={`font-mono text-[12px] ${diffColor[p.difficulty]}`}>{p.difficulty}</span>
            <span className="rounded-full border border-rule px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-muted">{p.pattern}</span>
            <span className="rounded-full border border-rule px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-muted">PostgreSQL</span>
          </div>
          <p className="text-ink-2"><Rich text={p.statement} /></p>
          <p className="mt-2 text-[14px] text-muted">{p.ordered ? t("orderMatters") : t("orderFree")}</p>

          <Eyebrow className="mb-1 mt-7">{t("tablesLabel")}</Eyebrow>
          {p.tables.map((tb) => (
            <DataTable
              key={tb.name}
              title={tb.name}
              sub={tb.columns.map(([c, type]) => `${c} ${type}`).join(", ")}
              table={{ columns: tb.columns.map(([c]) => c), rows: example[tb.name] ?? [] }}
            />
          ))}

          <Eyebrow className="mb-1 mt-6">{t("exampleOutput")}</Eyebrow>
          <DataTable table={p.output} />

          <div className="mt-7">
            {p.hints.map((h, i) => (
              <details key={i} className="group border-t border-rule py-3.5">
                <summary className="flex cursor-pointer list-none justify-between font-medium [&::-webkit-details-marker]:hidden">
                  {t("hint", { n: i + 1 })}
                  <span className="font-mono text-muted group-open:hidden">+</span>
                  <span className="hidden font-mono text-muted group-open:inline">−</span>
                </summary>
                <p className="pt-2.5 text-ink-2"><Rich text={h} /></p>
              </details>
            ))}
            <details className="group border-y border-rule py-3.5">
              <summary className="flex cursor-pointer list-none justify-between font-medium [&::-webkit-details-marker]:hidden">
                {t("solution")}
                <span className="font-mono text-muted group-open:hidden">+</span>
                <span className="hidden font-mono text-muted group-open:inline">−</span>
              </summary>
              <div className="pt-2.5">
                <p className="mb-2 text-[14px] italic text-muted">{t("solutionWarn")}</p>
                <Code code={p.solution} lang="sql" />
                <p className="text-[14px] text-ink-2">
                  <span className="eyebrow mr-2">{t("explanation")}</span>
                  <Rich text={p.explain} />
                </p>
              </div>
            </details>
          </div>
        </section>

        {/* editor + results */}
        <section className="flex min-w-0 flex-col gap-3.5 pb-14 pt-5 lg:pl-8">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <span className="rounded-xl border border-rule bg-accent px-3 py-1.5 font-mono text-[12.5px] font-medium text-accent-ink">PostgreSQL</span>
            <Timer />
          </div>

          <Editor value={code} onChange={changeCode} onRun={run} />

          <div className="flex items-center gap-2">
            <button type="button" className="btn" onClick={run} disabled={status !== "idle"}>
              {status === "idle" ? `${t("run")} ▸` : t("running")}
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                if (confirm(t("resetConfirm"))) changeCode(starter);
              }}
            >
              {t("reset")}
            </button>
            <span className="ml-auto hidden text-[12.5px] text-muted sm:inline">{t("runHint")}</span>
          </div>

          <div className={`mt-1 px-5 pb-3 ${status === "idle" && !outcome ? "hidden" : "card"}`} aria-live="polite">
            {status === "loading" && <p className="py-3.5 text-[16px] font-semibold text-muted">{t("loadingDb")}</p>}
            {status === "running" && <p className="py-3.5 text-[16px] font-semibold text-muted">{t("running")}</p>}
            {status === "idle" && outcome?.kind === "error" && (
              <>
                <p className="py-3.5 text-[16px] font-semibold text-bad">Error</p>
                <pre className="max-h-48 overflow-auto whitespace-pre-wrap rounded-xl bg-bad-bg px-3.5 py-2.5 font-mono text-[12.5px] text-bad">{outcome.error}</pre>
              </>
            )}
            {status === "idle" && outcome?.kind === "done" && (
              <>
                <p className={`py-3.5 text-[16px] font-semibold ${passed === outcome.cases.length ? "text-ok" : "text-bad"}`}>
                  {passed === outcome.cases.length ? t("allPassed", { n: outcome.cases.length }) : t("somePassed", { a: passed, b: outcome.cases.length })}
                </p>
                {outcome.cases.map((c, i) => {
                  const v = verdicts[i];
                  const ok = !!v?.ok;
                  return (
                    <div key={i} className="border-t border-rule-2 py-2.5">
                      <div className="flex items-baseline gap-2 font-mono text-[12.5px]">
                        <span className={ok ? "text-ok" : "text-bad"}>{ok ? "✓" : "✕"}</span>
                        <span className="text-ink-2">{i === 0 ? t("testExample") : t("testHidden", { n: i })}</span>
                        {!ok && !c.error && <span className="text-muted">{why(v, i)}</span>}
                      </div>
                      {c.error && (
                        <pre className="mt-2 max-h-40 overflow-auto whitespace-pre-wrap rounded-xl bg-bad-bg px-3.5 py-2.5 font-mono text-[12.5px] text-bad">{c.error}</pre>
                      )}
                      {/* show tables for the example always, and for hidden tests only when they fail */}
                      {c.got && (i === 0 || !ok) && (
                        <div className="grid gap-x-4 sm:grid-cols-2">
                          <DataTable title={t("yourOutput")} table={c.got} />
                          {!ok && c.expected && <DataTable title={t("expectedOutput")} table={c.expected} />}
                        </div>
                      )}
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
