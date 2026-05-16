import type { Metadata } from "next";

import CartPage from "@/components/pages/CartPage";

export function generateMetadata(): Metadata {
  return {
    title: "Корзина",
    description:
      "Корзина Klimat72 с выбранными кондиционерами, монтажом и итоговой стоимостью заказа."
  };
}

export default function Page() {
  return <CartPage />;
}
