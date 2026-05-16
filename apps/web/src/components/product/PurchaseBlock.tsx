import { Calendar, Truck, Package, HelpCircle, Star } from 'lucide-react';
import { Button } from '@/components/ui/primitives/Button';

interface PurchaseBlockProps {
  brand: string;
  productName: string;
  article: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  equipmentPrice: string;
  installationPrice: string;
  monthlyPrice: string;
  nextSlot: string;
  specs: {
    area: string;
    btu: string;
    inverter: boolean;
    noise: string;
    winterTemp: string;
    warranty: string;
  };
}

export function PurchaseBlock({
  brand,
  productName,
  article,
  rating,
  reviewsCount,
  inStock,
  equipmentPrice,
  installationPrice,
  monthlyPrice,
  nextSlot,
  specs,
}: PurchaseBlockProps) {
  return (
    <div className="bg-white rounded-xl p-6 border border-[var(--border-color)] md:sticky md:top-24">
      {/* Brand */}
      <div className="mb-3">
        <a href="#" className="text-[14px] text-[var(--primary-brand)] hover:underline">
          {brand}
        </a>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-2 mb-2">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(rating)
                  ? 'fill-[var(--warning)] text-[var(--warning)]'
                  : 'text-gray-300'
              }`}
            />
          ))}
        </div>
        <span className="text-[14px] font-medium text-[var(--text-primary)]">{rating}</span>
        <span className="text-[14px] text-[var(--text-muted)]">· {reviewsCount} отзывов</span>
      </div>

      {/* Article */}
      <p className="text-[12px] text-[var(--text-muted)] mb-4">
        Артикул: {article}
      </p>

      {/* Stock Badge */}
      {inStock && (
        <div className="flex items-center gap-2 mb-6 px-3 py-2 bg-[var(--success-light)] rounded-lg">
          <div className="w-2 h-2 bg-[var(--success)] rounded-full" />
          <span className="text-[14px] font-medium text-[var(--success)]">
            В наличии в Тюмени
          </span>
        </div>
      )}

      {/* Price Block */}
      <div className="mb-6 p-4 bg-[var(--bg-base)] rounded-xl">
        <p className="text-[12px] text-[var(--text-muted)] mb-2">
          Только оборудование: {equipmentPrice}
        </p>
        <div className="flex items-baseline gap-3 mb-1">
          <div className="text-[32px] font-bold text-[var(--text-primary)]">
            {installationPrice}
          </div>
          <div className="px-3 py-1 bg-[var(--primary-brand)] text-white text-[12px] font-medium rounded-full">
            с монтажом ✓
          </div>
        </div>
        <button className="text-[12px] text-[var(--primary-brand)] hover:underline italic mb-2 flex items-center gap-1">
          Что включено
          <HelpCircle className="w-3 h-3" />
        </button>
        <p className="text-[14px] text-[var(--text-muted)] mb-1">
          {monthlyPrice}
        </p>
        <a href="#" className="text-[12px] text-[var(--primary-brand)] hover:underline">
          Рассчитать рассрочку →
        </a>
      </div>

      {/* Next Slot */}
      <div className="mb-6 p-3 border border-[var(--border-color)] rounded-lg">
        <div className="flex items-start gap-2 mb-1">
          <Calendar className="w-4 h-4 text-[var(--primary-brand)] mt-0.5" />
          <div>
            <p className="text-[13px] text-[var(--text-secondary)]">
              Ближайший слот монтажа:
            </p>
            <p className="text-[14px] font-medium text-[var(--text-primary)]">
              {nextSlot}
            </p>
          </div>
        </div>
        <a href="#" className="text-[12px] text-[var(--primary-brand)] hover:underline ml-6">
          Выбрать другой слот →
        </a>
      </div>

      {/* Quick Specs */}
      <div className="grid grid-cols-3 gap-2 mb-6 p-4 bg-[var(--bg-base)] rounded-lg">
        <div className="text-center">
          <div className="text-[20px] mb-1">📐</div>
          <div className="text-[12px] font-medium text-[var(--text-primary)]">{specs.area}</div>
        </div>
        <div className="text-center">
          <div className="text-[20px] mb-1">❄️</div>
          <div className="text-[12px] font-medium text-[var(--text-primary)]">{specs.btu}</div>
        </div>
        <div className="text-center">
          <div className="text-[20px] mb-1">🔄</div>
          <div className="text-[12px] font-medium text-[var(--text-primary)]">
            {specs.inverter ? 'Инвертор' : 'Обычный'}
          </div>
        </div>
        <div className="text-center">
          <div className="text-[20px] mb-1">🔇</div>
          <div className="text-[12px] font-medium text-[var(--text-primary)]">{specs.noise}</div>
        </div>
        <div className="text-center">
          <div className="text-[20px] mb-1">🌡️</div>
          <div className="text-[12px] font-medium text-[var(--text-primary)]">{specs.winterTemp}</div>
        </div>
        <div className="text-center">
          <div className="text-[20px] mb-1">🛡️</div>
          <div className="text-[12px] font-medium text-[var(--text-primary)]">{specs.warranty}</div>
        </div>
      </div>

      {/* Buttons */}
      <div className="space-y-3 mb-6">
        <Button variant="primary" size="lg" className="w-full">
          В корзину — {installationPrice}
        </Button>
        <Button variant="secondary" size="lg" className="w-full">
          Купить в 1 клик
        </Button>
        <Button variant="ghost" size="lg" className="w-full">
          Задать вопрос
        </Button>
      </div>

      {/* Delivery */}
      <div className="space-y-2 text-[13px]">
        <div className="flex items-start gap-2 text-[var(--text-secondary)]">
          <Truck className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <span>Бесплатная доставка при заказе с монтажом</span>
        </div>
        <div className="flex items-start gap-2 text-[var(--text-secondary)]">
          <Package className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <span>
            Самовывоз: ул. Мельникайте, 123{' '}
            <a href="#" className="text-[var(--primary-brand)] hover:underline">
              (посмотреть на карте)
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
