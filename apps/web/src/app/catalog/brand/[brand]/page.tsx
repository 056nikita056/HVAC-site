import type { Metadata } from "next";

import CatalogPage from "@/components/pages/CatalogPage";

interface BrandPageProps {
  params: {
    brand: string;
  };
}

export function generateMetadata({ params }: BrandPageProps): Metadata {
  return {
    title: `Бренд: ${params.brand}`,
    description:
      "Страница бренда Klimat72 на базе каталога кондиционеров. Фильтрация по бренду будет подключена к API позднее."
  };
}

export default function BrandPage() {
  return <CatalogPage />;
}
