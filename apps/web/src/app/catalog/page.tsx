import type { Metadata } from "next";
import { redirect } from "next/navigation";

export function generateMetadata(): Metadata {
  return {
    title: "Каталог кондиционеров",
    description:
      "Каталог кондиционеров Klimat72. Для MVP общий каталог перенаправляет на настенные сплит-системы."
  };
}

export default function CatalogIndexPage() {
  redirect("/catalog/split");
}
