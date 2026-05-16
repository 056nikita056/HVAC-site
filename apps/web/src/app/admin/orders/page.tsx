import type { Metadata } from "next";

import OrdersList from "@/components/pages/admin/OrdersList";

export function generateMetadata(): Metadata {
  return {
    title: "Заказы",
    description:
      "Список заказов Klimat72 с поиском, статусами и карточкой деталей заказа."
  };
}

export default function AdminOrdersPage() {
  return <OrdersList />;
}
