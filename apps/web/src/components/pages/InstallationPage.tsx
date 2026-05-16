'use client';

import { FileCheck, Clock, Truck, Wrench, PlayCircle, Shield } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Button } from '@/components/ui/primitives/Button';
import { PriceTable } from '@/components/layout/PriceTable';
import { WhatsIncluded } from '@/components/layout/WhatsIncluded';
import { ProcessTimeline } from '@/components/layout/ProcessTimeline';
import { PhotoGallery } from '@/components/layout/PhotoGallery';
import { BookingForm } from '@/components/checkout/BookingForm';
import { ReviewCard } from '@/components/layout/ReviewCard';

export default function InstallationPage() {
  const priceRows = [
    { service: 'Стандартный (трасса до 3 м)', price: '12 000 ₽' },
    { service: 'Каждый дополнительный метр трассы', price: '800 ₽/м' },
    { service: 'Штробление в кирпиче', price: '1 500 ₽/м' },
    { service: 'Штробление в монолите', price: '3 000 ₽/м' },
    { service: 'Зимний комплект (обогрев дренажа)', price: '8 500 ₽' },
    { service: 'Декоративный короб (на 1 м)', price: '600 ₽/м' },
    { service: 'Работа с автовышкой (согл.)', price: 'от 8 000 ₽' },
    { service: 'Демонтаж старого кондиционера', price: '3 500 ₽' },
  ];

  const includedItems = [
    { text: 'Прокладка медной трассы до 3 метров' },
    { text: 'Сверление отверстий в стене под трассу' },
    { text: 'Вакуумирование системы' },
    { text: 'Заправка фреоном по норме' },
    { text: 'Монтаж внутреннего и наружного блока' },
    { text: 'Подключение к электросети' },
    { text: 'Установка дренажной системы' },
    { text: 'Пуско-наладка и тестирование' },
    { text: 'Инструктаж по использованию' },
    { text: 'Гарантия на работы 2 года' },
  ];

  const extraItems = [
    { text: 'Трасса свыше 3 метров', price: '800 ₽/м' },
    { text: 'Штробление стен (скрытая прокладка)', price: 'от 1 500 ₽/м' },
    { text: 'Зимний комплект для работы при минусе', price: '8 500 ₽' },
    { text: 'Декоративный короб для трассы', price: '600 ₽/м' },
    { text: 'Работа на высоте от 5 этажа с автовышкой', price: 'от 8 000 ₽' },
    { text: 'Демонтаж старого оборудования', price: '3 500 ₽' },
  ];

  const timelineSteps = [
    {
      number: 1,
      title: 'Заявка',
      description: 'Оставьте заявку онлайн или по телефону',
      icon: <FileCheck className="w-6 h-6" />,
    },
    {
      number: 2,
      title: 'Согласование',
      description: 'Менеджер уточнит детали и озвучит цену',
      icon: <Clock className="w-6 h-6" />,
    },
    {
      number: 3,
      title: 'Доставка',
      description: 'Привезём оборудование в срок',
      icon: <Truck className="w-6 h-6" />,
    },
    {
      number: 4,
      title: 'Монтаж 2–4 ч',
      description: 'Установим и подключим всё',
      icon: <Wrench className="w-6 h-6" />,
    },
    {
      number: 5,
      title: 'Пуско-наладка',
      description: 'Протестируем и покажем, как пользоваться',
      icon: <PlayCircle className="w-6 h-6" />,
    },
    {
      number: 6,
      title: 'Гарантия',
      description: 'Выдадим документы и гарантию 2 года',
      icon: <Shield className="w-6 h-6" />,
    },
  ];

  const photos = [
    { url: '/images/product-mitsubishi-msz-ln25vg.jpg', alt: 'Внутренний блок кондиционера' },
    { url: '/images/product-outdoor-unit.jpg', alt: 'Наружный блок кондиционера' },
    { url: '/images/installation-master.jpg', alt: 'Мастер устанавливает внутренний блок' },
    { url: '/images/installation-copper-lines.jpg', alt: 'Подключение медной трассы кондиционера' },
    { url: '/images/hero-hvac-interior.jpg', alt: 'Кондиционер в современном интерьере' },
    { url: '/images/installation-finished-bedroom.jpg', alt: 'Готовая установка в спальне' },
    { url: '/images/turnkey-package.jpg', alt: 'Комплект кондиционера под ключ' },
    { url: '/images/product-ballu-igreen.jpg', alt: 'Настенный внутренний блок после монтажа' },
    { url: '/images/installation-outdoor-block.jpg', alt: 'Установка наружного блока на фасаде' },
    { url: '/images/product-daikin-ftxb35c.jpg', alt: 'Внутренний блок на стене' },
    { url: '/images/product-energolux-sas07.jpg', alt: 'Кондиционер с пультом управления' },
    { url: '/images/product-hisense-as09uw.jpg', alt: 'Премиальный внутренний блок кондиционера' },
  ];

  const reviews = [
    {
      name: 'Сергей Волков',
      date: '15 апреля 2026',
      rating: 5,
      text: 'Отличная работа! Приехали день в день, в указанное время. Монтаж занял 3 часа, всё чисто убрали. Показали, как пользоваться пультом. Рекомендую!',
      verified: true,
    },
    {
      name: 'Ольга Смирнова',
      date: '10 апреля 2026',
      rating: 5,
      text: 'Ставили кондиционер в спальню на 4 этаже. Мастера вежливые, всё объяснили. Трассу проложили аккуратно, в коробе. Через неделю приехали на бесплатную проверку.',
      verified: true,
    },
    {
      name: 'Дмитрий Петров',
      date: '5 апреля 2026',
      rating: 5,
      text: 'Монтировали Mitsubishi в частном доме. Внешний блок на высоте 6 метров — приехали с автовышкой. Работали быстро и качественно. Цена по прайсу, без накруток.',
      verified: true,
    },
  ];

  const scrollToPrice = () => {
    const priceSection = document.getElementById('price');
    if (priceSection) {
      priceSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[var(--primary-light)] to-white border-b border-[var(--border-color)]">
        <div className="max-w-[1240px] mx-auto px-6 py-16 md:py-24">
          <Breadcrumbs
            items={[
              { label: 'Главная', href: '/' },
              { label: 'Услуги', href: '/services/installation' },
              { label: 'Монтаж кондиционера' },
            ]}
            className="mb-6"
          />

          <div className="max-w-[720px]">
            <h1 className="text-[36px] md:text-[48px] font-bold text-[var(--text-primary)] mb-4">
              Монтаж кондиционера в Тюмени
            </h1>
            <p className="text-[18px] md:text-[20px] text-[var(--text-secondary)] mb-8">
              Выезд в конкретный слот, без «позвоним и уточним». Гарантия на работы 2 года.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button variant="primary" size="lg">
                Записаться на монтаж
              </Button>
              <Button variant="ghost" size="lg" onClick={scrollToPrice}>
                Прайс ↓
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-6 py-12 space-y-16">
        {/* Price Table */}
        <section id="price">
          <PriceTable
            rows={priceRows}
            note="Финальная стоимость озвучивается на месте только если объект нестандартный — узкий пролёт, монолит, высота > 5 м. В обычных квартирах цена равна прайсу."
          />
        </section>

        {/* What's Included */}
        <section>
          <WhatsIncluded
            includedItems={includedItems}
            extraItems={extraItems}
            basePrice="12 000 ₽"
          />
        </section>

        {/* Process Timeline */}
        <section>
          <ProcessTimeline steps={timelineSteps} />
        </section>

        {/* Photo Gallery */}
        <section>
          <h2 className="text-[24px] font-bold text-[var(--text-primary)] mb-6">
            Примеры наших работ
          </h2>
          <PhotoGallery photos={photos} columns={4} />
        </section>

        {/* Reviews */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[24px] font-bold text-[var(--text-primary)]">
              Отзывы о монтаже
            </h2>
            <Button variant="ghost" size="sm">
              Все отзывы по монтажу
            </Button>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <ReviewCard key={index} {...review} />
            ))}
          </div>
        </section>

        {/* Booking Form */}
        <section>
          <BookingForm />
        </section>
      </div>
    </div>
  );
}
