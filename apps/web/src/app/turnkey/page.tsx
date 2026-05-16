import type { Metadata } from "next";

import TurnkeyPage from "@/components/pages/TurnkeyPage";

export function generateMetadata(): Metadata {
  return {
    title: "Кондиционер под ключ",
    description:
      "Готовые пакеты кондиционеров под ключ от Klimat72: оборудование, монтаж, гарантия и сервис."
  };
}

export default function Page() {
  return <TurnkeyPage />;
}
