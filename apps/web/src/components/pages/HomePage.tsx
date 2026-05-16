'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Send, MessageCircle } from 'lucide-react';
import { HeroSection } from '@/components/layout/HeroSection';
import { StatsStrip } from '@/components/layout/StatsStrip';
import { ProductCard } from '@/components/catalog/ProductCard';
import { PackageCard } from '@/components/layout/PackageCard';
import { USPCard } from '@/components/layout/USPCard';
import { ProcessStep } from '@/components/layout/ProcessStep';
import { ReviewCard } from '@/components/layout/ReviewCard';
import { PromoBanner } from '@/components/layout/PromoBanner';
import { Accordion } from '@/components/ui/primitives/Accordion';
import { Input } from '@/components/ui/primitives/Input';
import { PhoneInput } from '@/components/ui/primitives/PhoneInput';
import { Select } from '@/components/ui/primitives/Select';
import { Checkbox } from '@/components/ui/primitives/Checkbox';
import { Button } from '@/components/ui/primitives/Button';

export default function HomePage() {
  const [showToast, setShowToast] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      {/* Hero Section */}
      <HeroSection />

      {/* Stats Strip */}
      <StatsStrip />

      {/* Popular Products */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-[32px] md:text-[40px] font-bold text-[var(--text-primary)] mb-2">
                Популярные модели
              </h2>
              <p className="text-[16px] md:text-[18px] text-[var(--text-secondary)]">
                Самые продаваемые кондиционеры с монтажом в Тюмени
              </p>
            </div>
            <Link href="/catalog/split" className="hidden md:flex items-center gap-2 text-[16px] font-medium text-[var(--primary-brand)] hover:gap-3 transition-all">
              Все модели
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ProductCard
              image="/images/product-mitsubishi-msz-ln25vg.jpg"
              brand="Mitsubishi Electric"
              name="MSZ-LN25VG Inverter"
              area="до 25 м²"
              priceFrom="Оборудование: 48 000 ₽"
              priceWithInstall="с монтажом 63 500 ₽"
              priceMonthly="или от 5 292 ₽/мес"
              badges={['hit', 'in-stock']}
              onAddToCart={() => setShowToast(true)}
            />
            <ProductCard
              image="/images/product-daikin-ftxb35c.jpg"
              brand="Daikin"
              name="FTXB35C Inverter"
              area="до 35 м²"
              priceWithInstall="с монтажом 54 000 ₽"
              priceMonthly="или от 4 500 ₽/мес"
              badges={['winter', 'in-stock']}
              onAddToCart={() => setShowToast(true)}
            />
            <ProductCard
              image="/images/product-hisense-as09uw.jpg"
              brand="Hisense"
              name="AS-09UW4SVETG"
              area="до 28 м²"
              priceWithInstall="с монтажом 41 500 ₽"
              priceMonthly="или от 3 458 ₽/мес"
              badges={['quiet', 'new']}
              onAddToCart={() => setShowToast(true)}
            />
            <ProductCard
              image="/images/product-energolux-sas07.jpg"
              brand="Energolux"
              name="SAS07Z3-A"
              area="до 20 м²"
              priceWithInstall="с монтажом 35 000 ₽"
              priceMonthly="или от 2 917 ₽/мес"
              badges={['in-stock']}
              onAddToCart={() => setShowToast(true)}
            />
          </div>

          <Link href="/catalog/split" className="md:hidden flex items-center justify-center gap-2 mt-6 text-[16px] font-medium text-[var(--primary-brand)]">
            Все модели
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Quiz Teaser */}
      <section className="bg-gradient-to-r from-[var(--primary-brand)] to-[var(--primary-dark)] text-white py-16 md:py-20">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="grid md:grid-cols-[60%_40%] gap-12 items-center">
            <div>
              <h2 className="text-[32px] md:text-[40px] font-bold mb-4">
                Не знаете, какой кондиционер выбрать?
              </h2>
              <p className="text-[16px] md:text-[18px] opacity-90 mb-8">
                Ответьте на 5 вопросов — подберём 3 лучших варианта для вашей квартиры или дома.
              </p>
              <Button variant="ghost" size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[var(--primary-brand)]">
                Пройти подбор за 60 секунд
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>

            <div className="hidden md:flex items-center justify-center">
              <div className="relative w-full max-w-[300px]">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
                  <div className="text-[64px] mb-4">📋</div>
                  <div className="flex justify-center gap-2 mb-4">
                    {[1, 2, 3, 4, 5].map((step) => (
                      <div
                        key={step}
                        className="w-10 h-2 bg-white/30 rounded-full"
                      />
                    ))}
                  </div>
                  <p className="text-[14px] opacity-80">5 простых вопросов</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-[32px] md:text-[40px] font-bold text-[var(--text-primary)] mb-4">
              Комплекты под ключ
            </h2>
            <p className="text-[16px] md:text-[18px] text-[var(--text-secondary)] max-w-2xl mx-auto">
              Оборудование + монтаж + расходники + гарантия. Одна цена, никаких сюрпризов.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <PackageCard
              title="БАЗОВЫЙ"
              label="Подходит для квартиры 25–35 м²"
              price="от 38 000 ₽"
              features={[
                'Кондиционер 9 BTU (3 модели на выбор)',
                'Стандартный монтаж до 3 м трассы',
                'Вакуумирование и заправка',
                'Гарантия на работы 2 года',
              ]}
            />

            <PackageCard
              title="ОПТИМАЛЬНЫЙ"
              label="Квартира 35–55 м², инвертор"
              price="от 58 000 ₽"
              features={[
                'Инвертор (тише, экономичнее)',
                'Зимний комплект включён',
                'Монтаж до 5 м трассы',
                'Вакуумирование и заправка',
                'Гарантия на работы 2 года',
              ]}
              popular
            />

            <PackageCard
              title="ПРЕМИУМ"
              label="Дом, спальня, премиум-бренды"
              price="от 95 000 ₽"
              features={[
                'Mitsubishi или Daikin',
                'Инвертор премиум-класса',
                'Монтаж до 7 м',
                'Зимний комплект',
                'Гарантия 3 года',
                'ТО через 6 мес. бесплатно',
              ]}
              premium
            />
          </div>
        </div>
      </section>

      {/* USPs */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1240px] mx-auto px-6">
          <h2 className="text-[32px] md:text-[40px] font-bold text-[var(--text-primary)] text-center mb-12">
            Почему выбирают Klimat72
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <USPCard
              icon="💰"
              title="Цена с монтажом сразу"
              description="Видите финальную стоимость на витрине, без звонков и сюрпризов"
            />
            <USPCard
              icon="📅"
              title="Онлайн-запись в реальный слот"
              description="Выбираете конкретное время, не «менеджер перезвонит»"
            />
            <USPCard
              icon="🌨"
              title="Работает при -25°C"
              description="Только модели, проверенные для тюменской зимы"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <USPCard
              icon="💳"
              title="Рассрочка 0%"
              description="12 месяцев без переплат, оформление за 5 минут"
            />
            <USPCard
              icon="🔧"
              title="Полный цикл"
              description="Подбор, продажа, монтаж, гарантийное и постгарантийное ТО"
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1240px] mx-auto px-6">
          <h2 className="text-[32px] md:text-[40px] font-bold text-[var(--text-primary)] text-center mb-16">
            Как мы работаем
          </h2>

          <div className="grid md:grid-cols-4 gap-8 md:gap-4">
            <ProcessStep
              number={1}
              icon="🎯"
              title="Подбор"
              description="Квиз за 60 сек или каталог с фильтрами — найдёте нужную модель"
            />
            <ProcessStep
              number={2}
              icon="🛒"
              title="Заказ"
              description="Добавляете в корзину, выбираете слот монтажа, оплачиваете онлайн"
            />
            <ProcessStep
              number={3}
              icon="🔧"
              title="Монтаж"
              description="Бригада приезжает в выбранное время, устанавливает за 2–4 часа"
            />
            <ProcessStep
              number={4}
              icon="✅"
              title="Гарантия"
              description="Акт выполненных работ, гарантия 2 года, сервис по одному звонку"
              isLast
            />
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-[32px] md:text-[40px] font-bold text-[var(--text-primary)] mb-4">
              Отзывы клиентов
            </h2>
            <div className="text-[24px] font-semibold text-[var(--text-primary)]">
              ⭐ 4.9 / 5
              <span className="text-[16px] text-[var(--text-secondary)] font-normal ml-2">
                (из 847 отзывов)
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <ReviewCard
              rating={5}
              name="Андрей К."
              location="Ленинский район"
              product="Daikin FTXB35C"
              date="12 мая 2026"
              text="Заказал с монтажом, всё прошло чётко. Приехали в 10 утра как договаривались, к 13:00 уже всё работало. Цена совпала с той, что была на сайте — никаких доп. расходов."
            />
            <ReviewCard
              rating={5}
              name="Марина С."
              location="Калининский район"
              product="Пакет Оптимальный"
              date="8 мая 2026"
              text="Долго выбирала, прошла квиз — предложили 3 варианта с объяснением. Взяла средний. Монтажники аккуратные, обули бахилы, убрали за собой. Рекомендую."
            />
            <ReviewCard
              rating={4}
              name="Офис ТехСнаб"
              location="B2B клиент"
              product="2× Mitsubishi Electric"
              date="1 мая 2026"
              text="Заказывали 2 блока для офиса. Монтаж в субботу, чтобы не мешать работе. Предоставили акт и гарантийные талоны. Будем обращаться снова."
            />
          </div>

          <div className="text-center">
            <a href="#" className="inline-flex items-center gap-2 text-[16px] font-medium text-[var(--primary-brand)] hover:gap-3 transition-all">
              Читать все отзывы
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <PromoBanner endDate={new Date('2026-05-31')} />

      {/* FAQ */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1240px] mx-auto px-6">
          <h2 className="text-[32px] md:text-[40px] font-bold text-[var(--text-primary)] mb-8">
            Частые вопросы
          </h2>

          <div className="max-w-3xl">
            <Accordion
              items={[
                {
                  id: '1',
                  question: 'Входит ли монтаж в цену на сайте?',
                  answer: 'Да, главная цена на витрине — это уже с монтажом. Рядом мелким шрифтом указана цена только за оборудование.',
                },
                {
                  id: '2',
                  question: 'Сколько стоит дополнительный метр трассы?',
                  answer: 'Каждый метр сверх стандартных 3 м — 800 ₽.',
                },
                {
                  id: '3',
                  question: 'Работает ли кондиционер на обогрев зимой в Тюмени?',
                  answer: 'Не все модели. Ищите бейдж «Зимний» или фильтр «Работа зимой» — это модели, сертифицированные до -25°C с зимним комплектом.',
                },
                {
                  id: '4',
                  question: 'Как выбрать мощность для своей квартиры?',
                  answer: 'Стандартное правило: 1 кВт на каждые 10 м². Для комнаты 25 м² — кондиционер 2.5 кВт (9 000 BTU).',
                },
                {
                  id: '5',
                  question: 'Можно ли записаться на монтаж без покупки оборудования?',
                  answer: 'Да, есть отдельная форма для монтажа уже купленного оборудования — страница «Монтаж».',
                },
              ]}
            />

            <div className="mt-8">
              <a href="#" className="inline-flex items-center gap-2 text-[16px] font-medium text-[var(--primary-brand)] hover:gap-3 transition-all">
                Все вопросы
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Callback CTA */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="grid md:grid-cols-[60%_40%] gap-12">
            {/* Form */}
            <div>
              <h2 className="text-[28px] md:text-[32px] font-bold text-[var(--text-primary)] mb-2">
                Не нашли подходящий?
              </h2>
              <p className="text-[16px] text-[var(--text-secondary)] mb-6">
                Подберём за 5 минут — опишите задачу
              </p>

              <div className="space-y-4">
                <Input label="Ваше имя" placeholder="Иван Петров" />
                <PhoneInput label="Телефон" />
                <Select
                  label="Удобное время"
                  options={[
                    { value: 'morning', label: 'Утром (9:00 - 12:00)' },
                    { value: 'afternoon', label: 'Днём (12:00 - 18:00)' },
                    { value: 'evening', label: 'Вечером (18:00 - 21:00)' },
                  ]}
                />
                <Checkbox label="Согласен на обработку персональных данных" />
                <Button variant="primary" size="lg" className="w-full">
                  Перезвоните мне
                </Button>
              </div>
            </div>

            {/* Messengers */}
            <div>
              <h3 className="text-[20px] font-semibold text-[var(--text-primary)] mb-6">
                Или напишите нам:
              </h3>

              <div className="space-y-3">
                <a
                  href="#"
                  className="flex items-center gap-4 p-4 border-2 border-[var(--border-color)] rounded-xl hover:border-[var(--primary-brand)] hover:shadow-md transition-all duration-200"
                >
                  <Send className="w-6 h-6 text-[#0088cc]" />
                  <span className="text-[16px] font-medium text-[var(--text-primary)]">
                    Написать в Telegram
                  </span>
                </a>

                <a
                  href="#"
                  className="flex items-center gap-4 p-4 border-2 border-[var(--border-color)] rounded-xl hover:border-[var(--primary-brand)] hover:shadow-md transition-all duration-200"
                >
                  <MessageCircle className="w-6 h-6 text-[#25D366]" />
                  <span className="text-[16px] font-medium text-[var(--text-primary)]">
                    WhatsApp
                  </span>
                </a>

                <a
                  href="#"
                  className="flex items-center gap-4 p-4 border-2 border-[var(--border-color)] rounded-xl hover:border-[var(--primary-brand)] hover:shadow-md transition-all duration-200"
                >
                  <div className="w-6 h-6 bg-[#0077FF] rounded-full flex items-center justify-center text-white text-[12px] font-bold">
                    VK
                  </div>
                  <span className="text-[16px] font-medium text-[var(--text-primary)]">
                    ВКонтакте
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
