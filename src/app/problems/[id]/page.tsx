import { notFound } from "next/navigation";
import { problems } from "@/content";
import { ProblemWorkspace } from "@/components/problems";

export function generateStaticParams() {
  return problems.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/problems/[id]">) {
  const { id } = await params;
  return { title: problems.find((p) => p.id === id)?.title };
}

export default async function Page({ params }: PageProps<"/problems/[id]">) {
  const { id } = await params;
  if (!problems.some((p) => p.id === id)) notFound();
  return <ProblemWorkspace id={id} />;
}
