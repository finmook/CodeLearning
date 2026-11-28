import { StackChallenge } from "@/components/views";

export default async function Page({ params }: PageProps<"/stack/[id]/challenge">) {
  const { id } = await params;
  return <StackChallenge id={id} />;
}
