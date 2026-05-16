import type { Metadata } from "next";

import ProductDetailPage from "@/components/pages/ProductDetailPage";

interface ProductPageProps {
  params: {
    category: string;
    slug: string;
  };
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  return {
    title: `Товар: ${params.slug}`,
    description:
      "Карточка кондиционера Klimat72 с галереей, характеристиками, ценой с монтажом и похожими моделями."
  };
}

export default function ProductPage() {
  return <ProductDetailPage />;
}
