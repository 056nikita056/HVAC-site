import { Calendar } from 'lucide-react';
import { ImageWithFallback } from '@/components/ui/primitives/ImageWithFallback';

interface OrderItem {
  id: number;
  image: string;
  name: string;
  withInstallation: boolean;
  price: number;
}

interface MiniOrderSummaryProps {
  items: OrderItem[];
  itemsTotal: number;
  installationTotal: number;
  total: number;
  installationDate?: string;
}

export function MiniOrderSummary({
  items,
  itemsTotal,
  installationTotal,
  total,
  installationDate,
}: MiniOrderSummaryProps) {
  return (
    <div className="bg-white rounded-xl p-6 border border-[var(--border-color)] shadow-[var(--shadow-card)] md:sticky md:top-24">
      <h3 className="text-[18px] font-bold text-[var(--text-primary)] mb-4">Ваш заказ</h3>

      {/* Items */}
      <div className="space-y-3 mb-4 pb-4 border-b border-[var(--border-color)]">
        {items.map((item) => (
          <div key={item.id} className="flex gap-3">
            <div className="w-12 h-12 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
              <ImageWithFallback
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
                width={48}
                height={48}
                sizes="48px"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-medium text-[var(--text-primary)] line-clamp-1">
                {item.name}
              </p>
              <p className="text-[12px] text-[var(--text-muted)]">
                {item.withInstallation ? 'с монтажом' : 'без монтажа'}
              </p>
            </div>
            <div className="text-[14px] font-medium text-[var(--text-primary)]">
              {item.price.toLocaleString('ru-RU')} ₽
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-[14px]">
          <span className="text-[var(--text-secondary)]">Товары:</span>
          <span className="font-medium text-[var(--text-primary)]">
            {itemsTotal.toLocaleString('ru-RU')} ₽
          </span>
        </div>

        {installationTotal > 0 && (
          <div className="flex items-center justify-between text-[14px]">
            <span className="text-[var(--text-secondary)]">Монтаж:</span>
            <span className="font-medium text-[var(--text-primary)]">
              {installationTotal.toLocaleString('ru-RU')} ₽
            </span>
          </div>
        )}
      </div>

      {/* Total */}
      <div className="flex items-center justify-between mb-4 pt-4 border-t border-[var(--border-color)]">
        <span className="text-[16px] font-semibold text-[var(--text-primary)]">Итого:</span>
        <span className="text-[24px] font-bold text-[var(--text-primary)]">
          {total.toLocaleString('ru-RU')} ₽
        </span>
      </div>

      {/* Installation Date */}
      {installationDate && (
        <div className="flex items-center gap-2 px-3 py-2 bg-[var(--success-light)] rounded-lg">
          <Calendar className="w-4 h-4 text-[var(--success)]" />
          <span className="text-[14px] text-[var(--success)] font-medium">
            Монтаж: {installationDate}
          </span>
        </div>
      )}
    </div>
  );
}
