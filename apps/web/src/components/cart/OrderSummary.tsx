'use client';

import { Lock, Shield, Package } from 'lucide-react';
import { Button } from '@/components/ui/primitives/Button';
import { Input } from '@/components/ui/primitives/Input';

interface OrderSummaryProps {
  itemsCount: number;
  itemsTotal: number;
  installationTotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  monthlyPayment?: number;
  onCheckout: () => void;
}

export function OrderSummary({
  itemsCount,
  itemsTotal,
  installationTotal,
  deliveryFee,
  discount,
  total,
  monthlyPayment,
  onCheckout,
}: OrderSummaryProps) {
  const installationServicesCount = installationTotal > 0 ? 1 : 0;

  return (
    <div className="bg-white rounded-xl p-6 border border-[var(--border-color)] shadow-[var(--shadow-card)] md:sticky md:top-24">
      <h3 className="text-[20px] font-bold text-[var(--text-primary)] mb-6">Итого</h3>

      {/* Summary Rows */}
      <div className="space-y-3 mb-4 pb-4 border-b border-[var(--border-color)]">
        <div className="flex items-center justify-between text-[14px]">
          <span className="text-[var(--text-secondary)]">
            Оборудование ({itemsCount} {itemsCount === 1 ? 'позиция' : itemsCount < 5 ? 'позиции' : 'позиций'})
          </span>
          <span className="font-medium text-[var(--text-primary)]">
            {itemsTotal.toLocaleString('ru-RU')} ₽
          </span>
        </div>

        {installationTotal > 0 && (
          <div className="flex items-center justify-between text-[14px]">
            <span className="text-[var(--text-secondary)]">
              Монтаж ({installationServicesCount} услуга)
            </span>
            <span className="font-medium text-[var(--text-primary)]">
              {installationTotal.toLocaleString('ru-RU')} ₽
            </span>
          </div>
        )}

        <div className="flex items-center justify-between text-[14px]">
          <span className="text-[var(--text-secondary)]">Доставка</span>
          <span className="font-medium text-[var(--success)]">
            {deliveryFee === 0 ? 'Бесплатно' : `${deliveryFee.toLocaleString('ru-RU')} ₽`}
          </span>
        </div>

        {discount > 0 && (
          <div className="flex items-center justify-between text-[14px]">
            <span className="text-[var(--text-secondary)]">Скидка</span>
            <span className="font-medium text-[var(--error)]">
              −{discount.toLocaleString('ru-RU')} ₽
            </span>
          </div>
        )}
      </div>

      {/* Total */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-[16px] font-semibold text-[var(--text-primary)]">ИТОГО</span>
        <span className="text-[28px] font-bold text-[var(--text-primary)]">
          {total.toLocaleString('ru-RU')} ₽
        </span>
      </div>

      {monthlyPayment && (
        <p className="text-[14px] text-[var(--text-muted)] mb-6">
          или от {monthlyPayment.toLocaleString('ru-RU')} ₽/мес × 12 без переплат
        </p>
      )}

      {/* Promo Code */}
      <div className="mb-6">
        <div className="flex gap-2">
          <Input placeholder="Введите промокод" className="flex-1" />
          <Button variant="secondary" size="md">Применить</Button>
        </div>
        <p className="text-[12px] text-[var(--text-muted)] mt-2">
          (Промокоды появятся в следующей версии)
        </p>
      </div>

      {/* Checkout Button */}
      <Button variant="primary" size="lg" className="w-full mb-4" onClick={onCheckout}>
        Оформить заказ →
      </Button>

      {/* Trust Row */}
      <div className="flex items-center justify-center gap-4 text-[12px] text-[var(--text-muted)]">
        <div className="flex items-center gap-1">
          <Lock className="w-3 h-3" />
          <span>Безопасная оплата</span>
        </div>
        <span>·</span>
        <div className="flex items-center gap-1">
          <Shield className="w-3 h-3" />
          <span>Гарантия возврата</span>
        </div>
        <span>·</span>
        <div className="flex items-center gap-1">
          <Package className="w-3 h-3" />
          <span>Быстрая доставка</span>
        </div>
      </div>
    </div>
  );
}
