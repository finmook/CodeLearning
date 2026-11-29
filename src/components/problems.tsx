"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { problems, type Problem } from "@/content";
import { normalise, runTests, type RunOutcome } from "@/lib/runner";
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
      <p className="mb-7 max-w-[42em] text-ink-2">{t("problemsSub")}</p>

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
