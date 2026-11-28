import { notFound } from "next/navigation";
import { getStack, stacks } from "@/content";
import { LessonView } from "@/components/stack";

export function generateStaticParams() {
  return stacks.flatMap((s) => s.lessons.map((_, i) => ({ id: s.id, n: String(i) })));
}

export default async function Page({ params }: PageProps<"/stack/[id]/learn/[n]">) {
  const { id, n } = await params;
  const index = Number(n);
  const stack = getStack(id);
  if (!stack || !Number.isInteger(index) || index < 0 || index >= stack.lessons.length) notFound();
  return <LessonView id={id} n={index} />;
}
