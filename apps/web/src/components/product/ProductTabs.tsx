'use client';

import { useState } from 'react';
import { Tabs } from '@/components/ui/primitives/Tabs';
import { Check, Star } from 'lucide-react';

interface ProductTabsProps {
  reviewsCount: number;
}

export function ProductTabs({ reviewsCount }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState('description');

  return (
    <div className="mt-12">
      <Tabs
        tabs={[
          { id: 'description', label: 'Описание' },
          { id: 'specs', label: 'Характеристики' },
          { id: 'installation', label: 'Монтаж' },
          { id: 'reviews', label: `Отзывы (${reviewsCount})` },
          { id: 'faq', label: 'FAQ' },
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      <div className="mt-8">
        {activeTab === 'description' && (
          <div className="space-y-6">
            <div className="prose max-w-none">
              <p className="text-[16px] text-[var(--text-primary)] leading-relaxed">
                Mitsubishi Electric MSZ-LN25VG — флагманская модель серии LN в компактном корпусе.
                Инверторный компрессор обеспечивает режим охлаждения с 7°C до +43°C и обогрев до -25°C.
                Эта модель создана для тех, кто ценит комфорт и энергоэффективность.
              </p>
              <p className="text-[16px] text-[var(--text-primary)] leading-relaxed">
                Система 3D i-see сканирует помещение инфракрасным датчиком и распределяет воздух
                туда, где находятся люди. Плазменный фильтр удаляет 99% бактерий и вирусов.
              </p>
            </div>

            {/* Highlighted Box */}
            <div className="border-l-4 border-[var(--primary-brand)] bg-[var(--primary-light)] p-6 rounded-r-lg">
              <h4 className="text-[18px] font-semibold text-[var(--text-primary)] mb-3">
                Кому подходит
              </h4>
              <p className="text-[16px] text-[var(--text-primary)] leading-relaxed">
                Для спальни или детской комнаты площадью 20–28 м². Один из самых тихих кондиционеров
                в своём классе — 19 дБ, как шёпот. Будет работать ночью не мешая сну.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'specs' && (
          <div className="space-y-6">
            {/* Основное */}
            <div>
              <h4 className="text-[18px] font-semibold text-[var(--text-primary)] mb-4">
                Основное
              </h4>
              <table className="w-full">
                <tbody className="divide-y divide-[var(--border-color)]">
                  <tr>
                    <td className="py-3 text-[14px] text-[var(--text-secondary)]">Площадь</td>
                    <td className="py-3 text-[14px] text-[var(--text-primary)] font-medium text-right">25 м²</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-[14px] text-[var(--text-secondary)]">Мощность охлаждения</td>
                    <td className="py-3 text-[14px] text-[var(--text-primary)] font-medium text-right">2.5 кВт</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-[14px] text-[var(--text-secondary)]">Мощность обогрева</td>
                    <td className="py-3 text-[14px] text-[var(--text-primary)] font-medium text-right">3.2 кВт</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-[14px] text-[var(--text-secondary)]">Тип компрессора</td>
                    <td className="py-3 text-[14px] text-[var(--text-primary)] font-medium text-right">Инвертор</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-[14px] text-[var(--text-secondary)]">Хладагент</td>
                    <td className="py-3 text-[14px] text-[var(--text-primary)] font-medium text-right">R32</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Технические */}
            <div>
              <h4 className="text-[18px] font-semibold text-[var(--text-primary)] mb-4">
                Технические характеристики
              </h4>
              <table className="w-full">
                <tbody className="divide-y divide-[var(--border-color)]">
                  <tr>
                    <td className="py-3 text-[14px] text-[var(--text-secondary)]">Размеры внутреннего блока</td>
                    <td className="py-3 text-[14px] text-[var(--text-primary)] font-medium text-right">798×295×225 мм</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-[14px] text-[var(--text-secondary)]">Уровень шума</td>
                    <td className="py-3 text-[14px] text-[var(--text-primary)] font-medium text-right">19 дБ</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-[14px] text-[var(--text-secondary)]">Класс энергоэффективности</td>
                    <td className="py-3 text-[14px] text-[var(--text-primary)] font-medium text-right">A+++</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-[14px] text-[var(--text-secondary)]">Длина трассы</td>
                    <td className="py-3 text-[14px] text-[var(--text-primary)] font-medium text-right">до 15 м</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'installation' && (
          <div className="space-y-6">
            {/* Price Breakdown */}
            <div className="bg-[var(--bg-base)] p-6 rounded-xl">
              <h4 className="text-[18px] font-semibold text-[var(--text-primary)] mb-4">
                Стандартный монтаж (3 м трассы): 12 000 ₽
              </h4>

              <div className="grid md:grid-cols-2 gap-3">
                {[
                  'Выезд мастера в выбранный слот',
                  'Разметка и бурение отверстия (стена до 50 см)',
                  'Установка кронштейнов наружного блока',
                  'Прокладка медной трассы до 3 м',
                  'Вакуумирование системы',
                  'Заправка фреоном R32',
                  'Пуско-наладка и проверка',
                  'Обучение пользованию пультом',
                  'Вывоз упаковки и мусора',
                  'Гарантия на работы 2 года',
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[var(--text-primary)]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Services */}
            <div>
              <h4 className="text-[18px] font-semibold text-[var(--text-primary)] mb-4">
                Оплачивается дополнительно
              </h4>
              <table className="w-full">
                <tbody className="divide-y divide-[var(--border-color)]">
                  <tr>
                    <td className="py-3 text-[14px] text-[var(--text-secondary)]">Доп. метр трассы</td>
                    <td className="py-3 text-[14px] text-[var(--text-primary)] font-medium text-right">800 ₽/м</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-[14px] text-[var(--text-secondary)]">Штробление в монолите</td>
                    <td className="py-3 text-[14px] text-[var(--text-primary)] font-medium text-right">от 2 500 ₽/м</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-[14px] text-[var(--text-secondary)]">Зимний комплект</td>
                    <td className="py-3 text-[14px] text-[var(--text-primary)] font-medium text-right">8 500 ₽</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-[14px] text-[var(--text-secondary)]">Вынос наружного блока (кронштейн)</td>
                    <td className="py-3 text-[14px] text-[var(--text-primary)] font-medium text-right">от 3 500 ₽</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-6">
            {/* Rating Summary */}
            <div className="flex items-center gap-8 p-6 bg-[var(--bg-base)] rounded-xl">
              <div className="text-center">
                <div className="text-[48px] font-bold text-[var(--text-primary)]">4.9</div>
                <div className="flex items-center gap-1 justify-center mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[var(--warning)] text-[var(--warning)]" />
                  ))}
                </div>
                <div className="text-[14px] text-[var(--text-muted)]">{reviewsCount} отзывов</div>
              </div>

              <div className="flex-1 space-y-2">
                {[
                  { stars: 5, count: 38 },
                  { stars: 4, count: 7 },
                  { stars: 3, count: 2 },
                  { stars: 2, count: 0 },
                  { stars: 1, count: 0 },
                ].map((item) => (
                  <div key={item.stars} className="flex items-center gap-3">
                    <span className="text-[14px] text-[var(--text-secondary)] w-8">{item.stars}★</span>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[var(--warning)]"
                        style={{ width: `${(item.count / reviewsCount) * 100}%` }}
                      />
                    </div>
                    <span className="text-[14px] text-[var(--text-muted)] w-8">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Review Cards */}
            <div className="space-y-4">
              {[
                {
                  name: 'Андрей К.',
                  district: 'Ленинский район',
                  date: '12 мая 2026',
                  rating: 5,
                  text: 'Отличный кондиционер, очень тихий. Монтажники приехали вовремя, всё установили за 3 часа. Работает идеально.',
                },
                {
                  name: 'Марина С.',
                  district: 'Калининский район',
                  date: '8 мая 2026',
                  rating: 5,
                  text: 'Купила для спальни. Ночью совершенно не слышно! Очень довольна покупкой.',
                },
                {
                  name: 'Игорь В.',
                  district: 'Центральный район',
                  date: '3 мая 2026',
                  rating: 4,
                  text: 'Хорошая модель, но цена высоковата. В целом доволен.',
                },
              ].map((review, index) => (
                <div key={index} className="border border-[var(--border-color)] rounded-xl p-6">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating
                            ? 'fill-[var(--warning)] text-[var(--warning)]'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="font-semibold text-[var(--text-primary)]">{review.name}</span>
                      <span className="text-[14px] text-[var(--text-muted)] ml-2">
                        {review.district}
                      </span>
                    </div>
                    <span className="text-[12px] text-[var(--text-muted)]">{review.date}</span>
                  </div>
                  <p className="text-[14px] text-[var(--text-primary)] leading-relaxed">
                    {review.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="space-y-4">
            {/* FAQ content would go here - using existing Accordion component */}
            <p className="text-[14px] text-[var(--text-secondary)]">
              Часто задаваемые вопросы о данной модели...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
