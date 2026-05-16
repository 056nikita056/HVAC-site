import type { Metadata } from "next";

import Dashboard from "@/components/pages/admin/Dashboard";

export function generateMetadata(): Metadata {
  return {
    title: "Дашборд",
    description:
      "Дашборд админ-панели Klimat72 с заказами, заявками, KPI и ближайшими монтажами."
  };
}

export default function AdminPage() {
  return <Dashboard />;
}
