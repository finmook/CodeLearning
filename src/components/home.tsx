"use client";

import Link from "next/link";
import { groups, problems, sqlProblems, stacks } from "@/content";
import { groupKey } from "@/lib/i18n";
import { usePrefs } from "./prefs";
import { Meter, StackMark } from "./ui";

export function Home() {
  const { t, tr, progress } = usePrefs();
  const totalLessons = stacks.reduce((n, s) => n + s.lessons.length, 0);
  const readLessons = Object.keys(progress.lessons).length;
  const solved = Object.keys(progress.solved).length;

  const stats = [
    { value: readLessons, of: totalLessons, label: t("statLessons") },
    { value: progress.answered, of: null, label: t("statAnswered") },
    { value: solved, of: problems.length + sqlProblems.length, label: t("statSolved") },
  ];

  return (
    <div className="mx-auto max-w-[1180px] px-5 sm:px-7">
      {/* Hero */}
      <section className="animate-rise pb-12 pt-14 md:pt-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-rule bg-paper px-3 py-1 text-[13px] font-medium text-ink-2 shadow-card">
          <span className="size-1.5 rounded-full bg-accent" />
          {stacks.length} tracks · {problems.length + sqlProblems.length} problems · EN / TH
        </span>
        <h1 className="display mt-6 max-w-[16ch] text-[clamp(40px,6vw,68px)]">
          {t("heroA")} <span className="text-accent">{t("heroB")}</span>
        </h1>
        <p className="mt-5 max-w-[38em] text-[18px] leading-relaxed text-ink-2">{t("heroLede")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={progress.last ?? "/stack/python"} className="btn px-5 py-3 text-[15px]">
            {progress.last ? t("continueWhere") : t("startLearning")} →
          </Link>
          <Link href="/problems" className="btn btn-ghost px-5 py-3 text-[15px]">
            {t("practiceProblems")}
          </Link>
        </div>

        <dl className="mt-12 grid gap-3 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="card px-5 py-4">
              <dt className="text-[13.5px] text-muted">{s.label}</dt>
              <dd className="mt-1 text-[30px] font-semibold tabular-nums tracking-tight">
                {s.value}
                {s.of != null && <span className="text-[17px] font-medium text-muted"> / {s.of}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Tracks */}
      <section className="pb-14 pt-4">
        <div className="mb-6">
          <h2 className="display text-[30px]">{t("indexTitle")}</h2>
          <p className="mt-1 text-muted">{t("indexSub")}</p>
        </div>

        {groups.map((g) => {
          const items = stacks.filter((s) => s.group === g);
          if (!items.length) return null;
          return (
            <div key={g} className="mb-9 last:mb-0">
              <h3 className="eyebrow mb-3">{t(groupKey(g))}</h3>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((s) => {
                  const read = s.lessons.filter((_, i) => progress.lessons[`${s.id}:${i}`]).length;
                  const best = progress.quiz[s.id];
                  return (
                    <li key={s.id}>
                      <Link
                        href={`/stack/${s.id}`}
                        className="card group flex h-full flex-col p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <StackMark id={s.id} />
                          {best && (
                            <span className="rounded-full bg-ok-bg px-2.5 py-0.5 text-[12px] font-semibold text-ok">
                              {best.best}/{best.total}
                            </span>
                          )}
                        </div>
                        <div className="mt-4 text-[19px] font-semibold tracking-tight group-hover:text-accent">{s.name}</div>
                        <p className="mt-1 flex-1 text-[14.5px] leading-snug text-ink-2">{tr(s.tagline)}</p>
                        <div className="mt-4 text-[12.5px] text-muted">
                          {t("lessonsN", { n: s.lessons.length })} · {t("questionsN", { n: s.quiz.length })}
                        </div>
                        <div className="mt-3">
                          <Meter value={read / s.lessons.length} label={t("readOf", { a: read, b: s.lessons.length })} />
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </section>

      {/* Practice */}
      <section className="pb-20">
        <h2 className="display mb-6 text-[30px]">{t("practiceTitle")}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { href: "/problems", tag: `${problems.length + sqlProblems.length} · JS / TS / Python / SQL`, title: t("problemsTileTitle"), body: t("problemsTileBody") },
            { href: "/drill", tag: `10 · ${stacks.length} tracks`, title: t("drillTileTitle"), body: t("drillTileBody") },
          ].map((x) => (
            <Link key={x.href} href={x.href} className="card group block p-6 transition hover:-translate-y-0.5 hover:shadow-lift">
              <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[12px] font-semibold text-accent">{x.tag}</span>
              <h3 className="mt-4 text-[21px] font-semibold tracking-tight group-hover:text-accent">{x.title}</h3>
              <p className="mt-1.5 text-ink-2">{x.body}</p>
              <span className="mt-4 inline-block text-[14.5px] font-semibold text-accent">{t("open")} →</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
