import { notFound }   from "next/navigation";
import { tableaux }    from "@/data/tableaux";
import ProductDetail   from "@/components/ProductDetail";
import type { Metadata } from "next";

interface Props { params: Promise<{ id: string }> }

export async function generateStaticParams() {
  return tableaux.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const t = tableaux.find((t) => t.id === id);
  if (!t) return {};
  return { title: `${t.title.fr} — Lawha Maroc`, description: t.description.fr };
}

export default async function TableauDetailPage({ params }: Props) {
  const { id } = await params;
  const tableau = tableaux.find((t) => t.id === id);
  if (!tableau) notFound();
  const related = tableaux.filter((t) => t.id !== id && t.artistSlug === tableau.artistSlug).slice(0, 3);
  return <ProductDetail artwork={tableau} related={related} />;
}
