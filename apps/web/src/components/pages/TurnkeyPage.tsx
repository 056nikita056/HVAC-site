import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { PackageCardDetailed } from '@/components/layout/PackageCardDetailed';
import { ComparisonTable } from '@/components/layout/ComparisonTable';

export default function TurnkeyPage() {
  const basicFeatures = [
    { text: 'Кондиционер 9 BTU (3 модели на выбор)', included: true },
    { text: 'Стандартный монтаж до 3 м', included: true },
    { text: 'Вакуумирование и заправка', included: true },
    { text: 'Гарантия на работы 2 года', included: true },
    { text: 'Зимний комплект', included: false, note: '(опционально +8 500 ₽)' },
    { text: 'Расширенная гарантия', included: false },
  ];

  const optimalFeatures = [
    { text: 'Инверторный кондиционер 12 BTU', included: true },
    { text: 'Монтаж до 5 м', included: true },
    { text: 'Зимний комплект включён', included: true },
    { text: 'Гарантия 2 года', included: true },
    { text: 'Выезд в течение 24 ч', included: true },
  ];

  const premiumFeatures = [
    { text: 'Mitsubishi Electric или Daikin', included: true },
    { text: 'Монтаж до 7 м трассы', included: true },
    { text: 'Зимний комплект', included: true },
    { text: 'Гарантия на работы 3 года', included: true },
    { text: 'ТО через 6 месяцев — бесплатно', included: true },
    { text: 'Приоритетный выезд сервиса', included: true },
  ];

  const comparisonRows = [
    {
      feature: 'Тип компрессора',
      basic: 'Обычный',
      optimal: 'Инвертор',
      premium: 'Инвертор',
    },
    {
      feature: 'Мощность',
      basic: '9 BTU',
      optimal: '12 BTU',
      premium: '12–18 BTU',
    },
    {
      feature: 'Длина трассы включена',
      basic: '3 м',
      optimal: '5 м',
      premium: '7 м',
    },
    {
      feature: 'Зимний комплект',
      basic: false,
      optimal: true,
      premium: true,
    },
    {
      feature: 'Гарантия на работы',
      basic: '2 года',
      optimal: '2 года',
      premium: '3 года',
    },
    {
      feature: 'ТО через 6 мес.',
      basic: false,
      optimal: false,
      premium: 'Бесплатно',
    },
    {
      feature: 'Приоритетный сервис',
      basic: false,
      optimal: false,
      premium: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[var(--primary-light)] to-white border-b border-[var(--border-color)]">
        <div className="max-w-[1240px] mx-auto px-6 py-16 md:py-20">
          <Breadcrumbs
            items={[
              { label: 'Главная', href: '/' },
              { label: 'Кондиционер под ключ' },
            ]}
            className="mb-6"
          />

          <div className="max-w-[720px] text-center mx-auto">
            <h1 className="text-[36px] md:text-[48px] font-bold text-[var(--text-primary)] mb-4">
              Кондиционер под ключ в Тюмени
            </h1>
            <p className="text-[18px] md:text-[20px] text-[var(--text-secondary)]">
              Три готовых пакета. Выберите — мы привезём, установим, настроим и дадим гарантию.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-6 py-12 space-y-16">
        {/* Package Cards */}
        <section>
          <div className="grid md:grid-cols-3 gap-6 items-start">
            {/* Basic */}
            <PackageCardDetailed
              title="БАЗОВЫЙ"
              label="Для квартиры · 25–35 м²"
              price="от 38 000 ₽"
              features={basicFeatures}
              ctaText="Выбрать модели в пакете"
              ctaVariant="secondary"
            />

            {/* Optimal */}
            <PackageCardDetailed
              title="ОПТИМАЛЬНЫЙ"
              label="Квартира 35–55 м² · Инвертор"
              price="от 58 000 ₽"
              features={optimalFeatures}
              popular={true}
              ctaText="Выбрать пакет"
              ctaVariant="primary"
            />

            {/* Premium */}
            <PackageCardDetailed
              title="ПРЕМИУМ"
              label="Дом · Спальня · Премиум"
              price="от 95 000 ₽"
              features={premiumFeatures}
              premium={true}
              brandLogos={['Mitsubishi', 'Daikin']}
              ctaText="Выбрать пакет"
              ctaVariant="secondary"
            />
          </div>
        </section>

        {/* Comparison Table */}
        <section>
          <ComparisonTable rows={comparisonRows} />
        </section>

        {/* Additional Info */}
        <section className="bg-white rounded-xl p-8 border border-[var(--border-color)] shadow-[var(--shadow-card)]">
          <h2 className="text-[24px] font-bold text-[var(--text-primary)] mb-4">
            Что входит во все пакеты?
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-[15px] text-[var(--text-primary)]">
            <ul className="space-y-2">
              <li>✓ Доставка до вашего адреса</li>
              <li>✓ Профессиональный монтаж</li>
              <li>✓ Вакуумирование системы</li>
              <li>✓ Заправка фреоном</li>
            </ul>
            <ul className="space-y-2">
              <li>✓ Пуско-наладка и тестирование</li>
              <li>✓ Инструктаж по эксплуатации</li>
              <li>✓ Гарантия на оборудование и работы</li>
              <li>✓ Выезд в удобный вам слот</li>
            </ul>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-[var(--primary-brand)] to-[var(--primary-dark)] rounded-xl p-8 md:p-12 text-center text-white">
          <h2 className="text-[28px] md:text-[32px] font-bold mb-4">
            Не определились с пакетом?
          </h2>
          <p className="text-[18px] mb-6 opacity-90">
            Пройдите короткий квиз — подберём идеальный вариант за 1 минуту
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 bg-white text-[var(--primary-brand)] rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Пройти квиз
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors">
              Получить консультацию
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
