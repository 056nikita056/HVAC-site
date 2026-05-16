import type { Metadata } from "next";

import CheckoutPage from "@/components/pages/CheckoutPage";

export function generateMetadata(): Metadata {
  return {
    title: "Оформление заказа",
    description:
      "Оформление заказа Klimat72: контакты, доставка, монтажный слот и способ оплаты."
  };
}

export default function Page() {
  return <CheckoutPage />;
}
