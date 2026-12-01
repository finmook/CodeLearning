import { notFound } from "next/navigation";
import { sqlProblems } from "@/content";
import { SqlWorkspace } from "@/components/problems";

export function generateStaticParams() {
  return sqlProblems.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/problems/sql/[id]">) {
  const { id } = await params;
  return { title: sqlProblems.find((p) => p.id === id)?.title };
}

export default async function Page({ params }: PageProps<"/problems/sql/[id]">) {
  const { id } = await params;
  if (!sqlProblems.some((p) => p.id === id)) notFound();
  return <SqlWorkspace id={id} />;
}
