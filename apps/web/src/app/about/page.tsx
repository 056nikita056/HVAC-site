import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  return {
    title: "О компании",
    description:
      "Информация о компании Klimat72, команде, опыте и подходе к монтажу климатической техники."
  };
}

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-[1240px] px-6 py-16">
      <h1 className="mb-4 text-[40px] font-bold text-[var(--text-primary)]">О компании</h1>
      <p className="max-w-2xl text-[18px] text-[var(--text-secondary)]">
        Здесь появится описание Klimat72, преимуществ сервиса и команды монтажников.
      </p>
    </section>
  );
}
