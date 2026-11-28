"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { L, Question } from "@/content";
import { usePrefs } from "./prefs";
import { Code, Eyebrow, Rich } from "./ui";

export type TaggedQuestion = Question & { tag?: string; defaultLang?: Question["lang"] };

type Run = {
  list: TaggedQuestion[];
  i: number;
  score: number;
  picked: number | null;
  fill: string;
  checked: boolean;
  wrong: TaggedQuestion[];
};

const shuffle = <T,>(xs: T[]) => {
  const a = xs.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const norm = (s: string) => s.trim().replace(/\s+/g, " ");
const isRight = (q: TaggedQuestion, r: Run) =>
  q.type === "mcq" ? r.picked === q.answer : q.answer.some((a) => norm(a) === norm(r.fill));

export function Quiz({
  questions,
  quizKey,
  title,
  intro,
  draw,
  backHref,
}: {
  questions: TaggedQuestion[];
  quizKey: string;
  title: string;
  intro: string;
  /** draw this many at random instead of using all */
  draw?: number;
  backHref?: string;
}) {
  const { t, tr, progress, update } = usePrefs();
  const [run, setRun] = useState<Run | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const best = progress.quiz[quizKey];

  const start = useCallback(
    (list?: TaggedQuestion[]) => {
      const pool = list ?? (draw ? shuffle(questions).slice(0, draw) : shuffle(questions));
      setRun({ list: pool, i: 0, score: 0, picked: null, fill: "", checked: false, wrong: [] });
    },
    [questions, draw],
  );

  const check = useCallback(
    (picked?: number) => {
      setRun((r) => {
        if (!r || r.checked) return r;
        const q = r.list[r.i];
        const next = { ...r, picked: picked ?? r.picked, checked: true };
        const ok = isRight(q, next);
        return { ...next, score: r.score + (ok ? 1 : 0), wrong: ok ? r.wrong : [...r.wrong, q] };
      });
      update((p) => ({ ...p, answered: p.answered + 1 }));
    },
    [update],
  );

  const advance = useCallback(() => {
    setRun((r) => (r && r.checked ? { ...r, i: r.i + 1, picked: null, fill: "", checked: false } : r));
  }, []);

  // record the score once the run ends
  const finished = run && run.i >= run.list.length;
  useEffect(() => {
    if (!finished || !run) return;
    update((p) => {
      const prev = p.quiz[quizKey];
      if (run.list.length < questions.length && !draw) return p; // retry-of-wrong runs don't count
      if (prev && prev.best / prev.total >= run.score / run.list.length) return p;
      return { ...p, quiz: { ...p.quiz, [quizKey]: { best: run.score, total: run.list.length } } };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  // keyboard: 1–4 to pick, Enter to continue
  useEffect(() => {
    if (!run || finished) return;
    const onKey = (e: KeyboardEvent) => {
      const q = run.list[run.i];
      const inInput = (e.target as HTMLElement)?.tagName === "INPUT";
      if (!run.checked && q.type === "mcq" && !inInput && /^[1-9]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) check(idx);
      } else if (run.checked && e.key === "Enter") {
        e.preventDefault();
        advance();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [run, finished, check, advance]);

  useEffect(() => {
    if (run && !run.checked && run.list[run.i]?.type === "fill") inputRef.current?.focus();
  }, [run]);

  /* ---------- intro ---------- */
  if (!run) {
    return (
      <div className="card my-8 max-w-[820px] animate-rise px-6 py-8 sm:px-10 sm:py-10">
        <Eyebrow>{t("tabChallenge")}</Eyebrow>
        <h2 className="display mb-3 mt-3 text-[clamp(28px,3.6vw,38px)]">{title}</h2>
        <p className="max-w-[36em] text-ink-2">{intro}</p>
        <div className="my-7 grid max-w-md grid-cols-2 gap-3">
          <div className="flex flex-col rounded-xl border border-rule bg-bg px-5 py-3.5">
            <b className="text-[26px] font-semibold leading-none tracking-tight">{draw ?? questions.length}</b>
            <span className="mt-1.5 text-[13px] text-muted">{t("questions")}</span>
          </div>
          <div className="flex flex-col rounded-xl border border-rule bg-bg px-5 py-3.5">
            <b className="text-[26px] font-semibold leading-none tracking-tight">{best ? `${best.best}/${best.total}` : "—"}</b>
            <span className="mt-1.5 text-[13px] text-muted">{t("bestScore")}</span>
          </div>
        </div>
        <button type="button" className="btn" onClick={() => start()}>
          {t("start")} →
        </button>
      </div>
    );
  }

  /* ---------- results ---------- */
  if (finished) {
    const pct = run.score / run.list.length;
    const answerText = (q: TaggedQuestion) =>
      q.type === "mcq" ? tr(q.options[q.answer] as L | string) : "`" + q.answer[0] + "`";
    return (
      <div className="card my-8 max-w-[820px] animate-rise px-6 py-8 sm:px-10 sm:py-10">
        <Eyebrow>{t("result")}</Eyebrow>
        <h2 className="display mb-2 mt-4 text-[64px] leading-none">
          {run.score}
          <small className="text-[30px] font-medium text-muted"> / {run.list.length}</small>
        </h2>
        <p className="mb-7 text-[18px] text-ink-2">{pct >= 0.9 ? t("msgGreat") : pct >= 0.6 ? t("msgGood") : t("msgLow")}</p>
        <div className="flex flex-wrap gap-2.5">
          {run.wrong.length > 0 && (
            <button type="button" className="btn" onClick={() => start(run.wrong)}>
              {t("retryWrong")} ({run.wrong.length})
            </button>
          )}
          <button type="button" className={run.wrong.length ? "btn btn-ghost" : "btn"} onClick={() => start()}>
            {draw ? t("newSet") : t("restart")}
          </button>
          {backHref && (
            <Link href={backHref} className="btn btn-ghost">
              {t("backToLessons")}
            </Link>
          )}
        </div>
        {run.wrong.length > 0 && (
          <div className="my-9 border-t border-rule">
            <Eyebrow className="mt-5">{t("toReview")}</Eyebrow>
            {run.wrong.map((q, i) => (
              <div key={i} className="border-b border-rule py-4">
                {q.tag && <span className="mb-1.5 mr-2 inline-block rounded-full border border-rule px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-muted">{q.tag}</span>}
                <p className="mb-1"><Rich text={q.q} /></p>
                <p className="text-[14px] text-ok">
                  <Rich text={t("answerWas", { a: answerText(q) })} />
                </p>
                <p className="mt-1 text-[14px] text-muted"><Rich text={q.explain} /></p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  /* ---------- question ---------- */
  const q = run.list[run.i];
  const ok = run.checked && isRight(q, run);
  const lastQ = run.i === run.list.length - 1;

  return (
    <div key={run.i} className="card my-8 max-w-[820px] animate-rise px-6 py-8 sm:px-10 sm:py-10">
      <div className="mb-2.5 flex items-center justify-between">
        <Eyebrow>{t("question", { a: run.i + 1, b: run.list.length })}</Eyebrow>
        <span className="font-mono text-[12px] text-muted">
          {run.score} ✓
        </span>
      </div>
      <div className="mb-8 h-1.5 overflow-hidden rounded-full bg-rule-2">
        <i className="block h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${(run.i / run.list.length) * 100}%` }} />
      </div>

      <div className="mb-3 flex items-center gap-2">
        {q.tag && <span className="rounded-full border border-accent px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-accent">{q.tag}</span>}
        <span className="eyebrow">{q.type === "fill" ? t("kind_fill") : t("kind_mcq")}</span>
      </div>
      <h3 className="mb-4 text-[clamp(19px,2.3vw,23px)] font-semibold leading-snug tracking-tight [&_code]:text-[0.82em]">
        <Rich text={q.q} />
      </h3>
      {q.code && <Code code={q.code} lang={q.lang ?? q.defaultLang} />}

      {q.type === "mcq" ? (
        <ul className="mt-5 flex flex-col gap-2">
          {q.options.map((opt, i) => {
            const state = !run.checked ? "" : i === q.answer ? "right" : i === run.picked ? "wrong" : "dim";
            return (
              <li key={i}>
                <button
                  type="button"
                  disabled={run.checked}
                  onClick={() => check(i)}
                  className={`grid w-full grid-cols-[28px_1fr_18px] items-baseline gap-2.5 rounded-xl border px-4 py-3.5 text-left text-[15.5px] shadow-card transition ${
                    state === "right"
                      ? "border-ok bg-ok-bg"
                      : state === "wrong"
                        ? "border-bad bg-bad-bg"
                        : state === "dim"
                          ? "border-rule bg-paper opacity-55"
                          : "border-rule bg-paper hover:border-accent hover:bg-accent-soft active:translate-y-px"
                  }`}
                >
                  <span className={`font-mono text-[12px] ${state === "right" ? "text-ok" : state === "wrong" ? "text-bad" : "text-muted"}`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <Rich text={opt} />
                  <span className={`text-right text-[14px] ${state === "right" ? "text-ok" : "text-bad"}`}>
                    {state === "right" ? "✓" : state === "wrong" ? "✕" : ""}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <form
          className="mt-5 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!run.checked && run.fill.trim()) check();
          }}
        >
          <input
            ref={inputRef}
            value={run.fill}
            disabled={run.checked}
            onChange={(e) => setRun({ ...run, fill: e.target.value })}
            placeholder={t("typeAnswer")}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            className={`flex-1 rounded-xl border bg-paper px-3.5 py-3 font-mono text-[15px] text-ink outline-none focus:border-ink ${
              run.checked ? (ok ? "border-ok bg-ok-bg" : "border-bad bg-bad-bg") : "border-rule"
            }`}
          />
          {!run.checked && (
            <button type="submit" className="btn" disabled={!run.fill.trim()}>
              {t("check")}
            </button>
          )}
        </form>
      )}

      {run.checked && (
        <div className="mt-6 animate-rise rounded-xl border border-rule bg-bg px-5 py-4">
          <div className={`mb-1.5 text-[18px] font-semibold ${ok ? "text-ok" : "text-bad"}`}>{ok ? t("correct") : t("wrong")}</div>
          {q.type === "fill" && !ok && (
            <p className="mb-1.5 text-ink-2">
              <Rich text={t("answerWas", { a: "`" + q.answer[0] + "`" })} />
            </p>
          )}
          <p className="text-ink-2">
            <Rich text={q.explain} />
          </p>
        </div>
      )}

      <div className="mt-7 flex items-center justify-between gap-4">
        <span className="hidden text-[12.5px] text-muted sm:inline">{t("keysHint")}</span>
        {run.checked && (
          <button type="button" className="btn ml-auto" onClick={advance} autoFocus>
            {lastQ ? t("seeResults") : t("nextQ")} →
          </button>
        )}
      </div>
    </div>
  );
}
