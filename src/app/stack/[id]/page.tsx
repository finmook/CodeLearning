import { LessonView } from "@/components/stack";

export default async function Page({ params }: PageProps<"/stack/[id]">) {
  const { id } = await params;
  return <LessonView id={id} n={0} />;
}
