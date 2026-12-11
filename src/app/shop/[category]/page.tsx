import { notFound } from "next/navigation";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

const VALID_CATEGORIES = [
  "men",
  "women",
  "shirts",
  "outerwear",
  "layers",
  "bottoms",
  "accessories",
];

export function generateStaticParams() {
  return VALID_CATEGORIES.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  return {
    title: `${category.toUpperCase()} — VOYAGER`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!VALID_CATEGORIES.includes(category.toLowerCase())) {
    notFound();
  }
  return <ShopCatalogClient activeCategory={category.toLowerCase()} />;
}
