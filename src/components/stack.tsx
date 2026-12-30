"use client";

import Link from "next/link";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getStack, type Block, type Stack } from "@/content";
import { groupKey } from "@/lib/i18n";
import { usePrefs } from "./prefs";
import { Diagram } from "./diagram";
import { Code, Eyebrow, Meter, Rich, StackMark } from "./ui";

export function useRememberPage() {
  const path = usePathname();
  const { update } = usePrefs();
  useEffect(() => {
    update((p) => (p.last === path ? p : { ...p, last: path }));
  }, [path, update]);
}

export function StackHeader({ id }: { id: string }) {
  const s = getStack(id)!;
  const { t } = usePrefs();
  const path = usePathname();
  const tabs = [
    { href: `/stack/${id}`, label: t("tabLearn"), count: s.lessons.length, on: path === `/stack/${id}` || path.includes("/learn/") },
    { href: `/stack/${id}/challenge`, label: t("tabChallenge"), count: s.quiz.length, on: path.endsWith("/challenge") },
    { href: `/stack/${id}/cheat`, label: t("tabCheat"), count: s.cheat.length, on: path.endsWith("/cheat") },
  ];
  return (
    <div className="pt-10">
      <div className="flex items-center gap-4">
        <StackMark id={id} size={52} />
        <div>
          <Eyebrow>{t(groupKey(s.group))}</Eyebrow>
          <h1 className="display mt-1 text-[clamp(30px,4vw,42px)]">{s.name}</h1>
        </div>
      </div>
      <p className="no-print mb-6 mt-4 max-w-[46em] text-[16.5px] text-ink-2">
        <Rich text={s.blurb} />
      </p>
      <nav className="no-print inline-flex max-w-full gap-1 overflow-x-auto rounded-xl border border-rule bg-paper p-1 shadow-card">
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-[14.5px] font-medium transition-colors ${
              tab.on ? "bg-accent text-accent-ink shadow-sm" : "text-ink-2 hover:bg-rule-2 hover:text-ink"
            }`}
          >
            {tab.label}
            <span className={`rounded-full px-1.5 text-[11.5px] ${tab.on ? "bg-white/20" : "bg-rule-2 text-muted"}`}>{tab.count}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}

const slug = (i: number) => `s-${i}`;

function BlockView({ b, stack, i }: { b: Block; stack: Stack; i: number }) {
  const { t } = usePrefs();
  if ("h" in b)
    return (
      <h3 id={slug(i)} className="mb-3 mt-12 scroll-mt-24 border-b border-rule pb-2 text-[21px] font-semibold tracking-tight">
        <Rich text={b.h} />
      </h3>
    );
  if ("p" in b) return <p className="mb-5 text-[16.5px] leading-[1.8] text-ink-2"><Rich text={b.p} /></p>;
  if ("list" in b)
    return (
      <ul className="mb-6 space-y-3 text-[16.5px] leading-[1.75] text-ink-2">
        {b.list.map((li, k) => (
          <li key={k} className="flex gap-3">
            <span className="mt-[0.75em] size-1.5 shrink-0 rounded-full bg-accent" />
            <span><Rich text={li} /></span>
          </li>
        ))}
      </ul>
    );
  if ("fig" in b) return <Diagram fig={b.fig} />;
  if ("code" in b) return <Code code={b.code} lang={b.lang ?? stack.lang} label={b.label} />;
  if ("summary" in b)
    return (
      <section className="mt-12 rounded-xl border border-rule bg-rule-2/40 px-6 py-5">
        <h3 className="mb-3 text-[13px] font-semibold uppercase tracking-wider text-muted">{t("keyPoints")}</h3>
        <ol className="space-y-2.5 text-[15.5px] leading-[1.7] text-ink-2">
          {b.summary.map((li, k) => (
            <li key={k} className="flex gap-3">
              <span className="mt-[0.15em] grid size-5 shrink-0 place-items-center rounded-full bg-accent text-[11px] font-semibold text-accent-ink">{k + 1}</span>
              <span><Rich text={li} /></span>
            </li>
          ))}
        </ol>
      </section>
    );
  const warn = "warn" in b;
  return (
    <aside className={`my-7 rounded-r-xl border-l-4 px-5 py-4 ${warn ? "border-bad bg-bad-bg" : "border-accent bg-accent-soft"}`}>
      <span className={`mb-1.5 block text-[13px] font-semibold ${warn ? "text-bad" : "text-accent"}`}>
        {warn ? t("careful") : t("note")}
      </span>
      <div className="text-[15.5px] leading-[1.75] text-ink-2"><Rich text={warn ? b.warn : b.tip} /></div>
    </aside>
  );
}

export function LessonView({ id, n }: { id: string; n: number }) {
  const s = getStack(id)!;
  const lesson = s.lessons[n];
  const { t, tr, progress, update } = usePrefs();
  useRememberPage();
  const key = (i: number) => `${id}:${i}`;
  const done = !!progress.lessons[key(n)];
  const readCount = s.lessons.filter((_, i) => progress.lessons[key(i)]).length;
  const markDone = (v = true) =>
    update((p) => {
      const lessons = { ...p.lessons };
      if (v) lessons[key(n)] = true;
      else delete lessons[key(n)];
      return { ...p, lessons };
    });
  const hrefFor = (i: number) => (i === 0 ? `/stack/${id}` : `/stack/${id}/learn/${i}`);
  const isLast = n === s.lessons.length - 1;
  const heads = lesson.blocks.flatMap((b, i) => ("h" in b ? [{ b, i }] : []));

  return (
    <div className="grid gap-8 pb-20 pt-8 grid-cols-[minmax(0,1fr)] lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
      <aside className="card self-start p-3 lg:sticky lg:top-[84px]">
        <div className="px-2 pb-3 pt-1">
          <Eyebrow>{t("contents")}</Eyebrow>
          <div className="mt-2.5">
            <Meter value={readCount / s.lessons.length} label={t("readOf", { a: readCount, b: s.lessons.length })} />
          </div>
        </div>
        <ol className="flex flex-col gap-0.5">
          {s.lessons.map((l, i) => {
            const on = i === n;
            const read = progress.lessons[key(i)];
            const prev = s.lessons[i - 1]?.section;
            const newSection = l.section && (!prev || prev.en !== l.section.en);
            return (
              <li key={i}>
                {newSection && (
                  <div className={`px-2 pb-1 text-[11.5px] font-semibold uppercase tracking-wider text-muted ${i === 0 ? "pt-1" : "pt-4"}`}>
                    {tr(l.section!)}
                  </div>
                )}
                <Link
                  href={hrefFor(i)}
                  className={`flex items-start gap-3 rounded-lg px-2 py-2 text-[14px] leading-snug transition-colors ${
                    on ? "bg-accent-soft font-medium text-accent" : "text-ink-2 hover:bg-rule-2 hover:text-ink"
                  }`}
                >
                  <span
                    className={`grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-semibold ${
                      read ? "bg-ok text-white" : on ? "bg-accent text-accent-ink" : "bg-rule-2 text-muted"
                    }`}
                  >
                    {read ? "✓" : i + 1}
                  </span>
                  <span>{tr(l.title)}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </aside>

      <article key={n} className="card max-w-[820px] animate-rise px-6 py-7 sm:px-10 sm:py-9">
        <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[12.5px] font-semibold text-accent">
          {t("lessonOf", { a: n + 1, b: s.lessons.length })}
        </span>
        <h2 className="display mb-6 mt-4 text-[clamp(26px,3.2vw,34px)]">{tr(lesson.title)}</h2>
        {heads.length >= 2 && (
          <nav className="no-print mb-8 rounded-xl border border-rule px-5 py-4">
            <div className="mb-2 text-[12.5px] font-semibold uppercase tracking-wider text-muted">{t("onThisPage")}</div>
            <ol className="grid gap-x-6 gap-y-1.5 text-[14.5px] sm:grid-cols-2">
              {heads.map(({ b, i }) => (
                <li key={i}>
                  <a href={`#${slug(i)}`} className="text-ink-2 hover:text-accent">{tr(b.h)}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {lesson.blocks.map((b, i) => (
          <BlockView key={i} b={b} stack={s} i={i} />
        ))}

        <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-rule pt-6">
          <button
            type="button"
            onClick={() => markDone(!done)}
            className={`inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-[14px] font-medium ${done ? "text-ok" : "text-muted hover:text-ink"}`}
          >
            <span
              className={`inline-grid size-[18px] place-items-center rounded-md border-[1.5px] text-[11px] leading-none ${
                done ? "border-ok bg-ok text-white" : "border-muted"
              }`}
            >
              {done ? "✓" : ""}
            </span>
            {done ? t("done") : t("markDone")}
          </button>
          <span className="flex-1" />
          {n > 0 && (
            <Link href={hrefFor(n - 1)} className="btn btn-ghost">
              ← {t("prev")}
            </Link>
          )}
          {isLast ? (
            <Link href={`/stack/${id}/challenge`} className="btn" onClick={() => markDone()}>
              {t("toChallenge")} →
            </Link>
          ) : (
            <Link href={hrefFor(n + 1)} className="btn" onClick={() => markDone()}>
              {t("next")} →
            </Link>
          )}
        </div>
      </article>
    </div>
  );
}
