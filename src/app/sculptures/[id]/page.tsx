import { notFound }   from "next/navigation";
import { sculptures }  from "@/data/sculptures";
import ProductDetail   from "@/components/ProductDetail";
import type { Metadata } from "next";

interface Props { params: Promise<{ id: string }> }

export async function generateStaticParams() {
  return sculptures.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const s = sculptures.find((s) => s.id === id);
  if (!s) return {};
  return { title: `${s.title.fr} — Lawha Maroc`, description: s.description.fr };
}

export default async function SculptureDetailPage({ params }: Props) {
  const { id } = await params;
  const sculpture = sculptures.find((s) => s.id === id);
  if (!sculpture) notFound();
  const related = sculptures.filter((s) => s.id !== id && s.artistSlug === sculpture.artistSlug).slice(0, 3);
  return <ProductDetail artwork={sculpture} related={related} />;
}
