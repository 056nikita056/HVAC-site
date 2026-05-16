import type { Metadata } from "next";

import CatalogPage from "@/components/pages/CatalogPage";

interface CategoryPageProps {
  params: {
    category: string;
  };
}

export function generateMetadata({ params }: CategoryPageProps): Metadata {
  return {
    title: `Каталог: ${params.category}`,
    description:
      "Категория каталога Klimat72 с фильтрами, сортировкой и карточками кондиционеров."
  };
}

export default function CategoryPage() {
  return <CatalogPage />;
}
