import type { Metadata } from "next";

import InstallationPage from "@/components/pages/InstallationPage";

export function generateMetadata(): Metadata {
  return {
    title: "Монтаж кондиционеров",
    description:
      "Услуги монтажа кондиционеров Klimat72 в Тюмени: цены, состав работ, этапы и форма записи."
  };
}

export default function Page() {
  return <InstallationPage />;
}
