import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const metadata = {
  title: "Archive Catalog — VOYAGER",
  description: "Explore VOYAGER Drop 01 outerwear, layers, bottoms, and field accessories.",
};

export default function ShopPage() {
  return <ShopCatalogClient activeCategory="all" />;
}
