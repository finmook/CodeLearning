import { notFound } from "next/navigation";
import { getStack, stacks } from "@/content";
import { StackHeader } from "@/components/stack";

export function generateStaticParams() {
  return stacks.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: LayoutProps<"/stack/[id]">) {
  const { id } = await params;
  return { title: getStack(id)?.name };
}

export default async function StackLayout({ children, params }: LayoutProps<"/stack/[id]">) {
  const { id } = await params;
  if (!getStack(id)) notFound();
  return (
    <div className="mx-auto max-w-[1180px] px-5 sm:px-7">
      <StackHeader id={id} />
      {children}
    </div>
  );
}
