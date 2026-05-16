import type { Metadata } from "next";

import HomePage from "@/components/pages/HomePage";

export function generateMetadata(): Metadata {
  return {
    title: "Кондиционеры с монтажом в Тюмени",
    description:
      "Klimat72 помогает подобрать, купить и установить кондиционер в Тюмени с гарантией на оборудование и монтаж."
  };
}

export default function Page() {
  return <HomePage />;
}
