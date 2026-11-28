import { CheatSheet } from "@/components/cheat";

export default async function Page({ params }: PageProps<"/stack/[id]/cheat">) {
  const { id } = await params;
  return <CheatSheet id={id} />;
}
