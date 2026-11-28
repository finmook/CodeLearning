"use client";

import Link from "next/link";
import { useMemo } from "react";
import { getStack, stacks } from "@/content";
import { usePrefs } from "./prefs";
import { Quiz, type TaggedQuestion } from "./quiz";
import { useRememberPage } from "./stack";

export function StackChallenge({ id }: { id: string }) {
  const s = getStack(id)!;
  const { t } = usePrefs();
  useRememberPage();
  const questions = useMemo<TaggedQuestion[]>(() => s.quiz.map((q) => ({ ...q, defaultLang: s.lang })), [s]);
  return (
    <Quiz
      key={id}
      questions={questions}
      quizKey={id}
      title={t("challengeTitle", { name: s.name })}
      intro={t("challengeIntro")}
      backHref={`/stack/${id}`}
    />
  );
}

export function Drill() {
  const { t } = usePrefs();
  const all = useMemo<TaggedQuestion[]>(
    () => stacks.flatMap((s) => s.quiz.map((q) => ({ ...q, tag: s.name, defaultLang: s.lang }))),
    [],
  );
  return (
    <div className="mx-auto max-w-[1180px] px-5 sm:px-7">
      <Quiz questions={all} quizKey="drill" draw={10} title={t("drillTitle")} intro={t("drillIntro")} />
    </div>
  );
}

export function NotFoundView() {
  const { t } = usePrefs();
  return (
    <div className="mx-auto max-w-[1180px] px-5 py-28 sm:px-7">
      <div className="eyebrow text-accent">404</div>
      <h1 className="display mb-6 mt-3 text-[44px]">{t("notFound")}</h1>
      <Link href="/" className="btn">← {t("home")}</Link>
    </div>
  );
}
