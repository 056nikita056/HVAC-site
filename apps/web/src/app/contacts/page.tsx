import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  return {
    title: "Контакты",
    description:
      "Контакты Klimat72: телефон, адрес, мессенджеры и форма обратной связи."
  };
}

export default function ContactsPage() {
  return (
    <section className="mx-auto max-w-[1240px] px-6 py-16">
      <h1 className="mb-4 text-[40px] font-bold text-[var(--text-primary)]">Контакты</h1>
      <p className="max-w-2xl text-[18px] text-[var(--text-secondary)]">
        Контактная информация и форма обратной связи будут добавлены после подключения данных.
      </p>
    </section>
  );
}
