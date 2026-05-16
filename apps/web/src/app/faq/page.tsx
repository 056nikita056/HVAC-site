import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  return {
    title: "FAQ",
    description:
      "Ответы на частые вопросы о покупке, доставке, монтаже и гарантии Klimat72."
  };
}

export default function FaqPage() {
  return (
    <section className="mx-auto max-w-[1240px] px-6 py-16">
      <h1 className="mb-4 text-[40px] font-bold text-[var(--text-primary)]">FAQ</h1>
      <p className="max-w-2xl text-[18px] text-[var(--text-secondary)]">
        Раздел с ответами на частые вопросы будет подключен к контентному API.
      </p>
    </section>
  );
}
