'use client';

import { Minus, Plus, X } from 'lucide-react';

import { Switch } from '@/components/ui/primitives/Switch';
import { ImageWithFallback } from '@/components/ui/primitives/ImageWithFallback';
import { type CartItem as CartStoreItem, useCartStore } from '@/store/cartStore';

type CartItemProps = CartStoreItem;

export function CartItem({
  productId,
  slug,
  imageUrl,
  name,
  price,
  priceWithInstall,
  quantity,
  withInstallation,
}: CartItemProps) {
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const toggleInstallation = useCartStore((state) => state.toggleInstallation);

  const installationPrice = priceWithInstall - price;
  const unitPrice = withInstallation ? priceWithInstall : price;
  const totalPrice = unitPrice * quantity;

  return (
    <div className="bg-white rounded-xl p-6 border border-[var(--border-color)]">
      <div className="flex gap-4">
        <div className="w-20 h-20 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
          <ImageWithFallback
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
            width={80}
            height={80}
            sizes="80px"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="text-[16px] font-semibold text-[var(--text-primary)] mb-1">
                {name}
              </h3>
              <p className="text-[12px] text-[var(--text-muted)]">Арт. {slug}</p>
            </div>

            <button
              onClick={() => removeItem(productId, withInstallation)}
              className="text-[var(--error)] hover:underline text-[14px] flex items-center gap-1 flex-shrink-0 ml-4"
            >
              <X className="w-4 h-4" />
              Удалить
            </button>
          </div>

          <div className="mb-4">
            <Switch
              label={withInstallation ? 'С монтажом' : 'Без монтажа'}
              checked={withInstallation}
              onChange={() => toggleInstallation(productId)}
            />
            {withInstallation ? (
              <p className="text-[12px] text-[var(--success)] mt-1 ml-12">
                +{installationPrice.toLocaleString('ru-RU')} ₽ за монтаж
              </p>
            ) : (
              <button
                onClick={() => toggleInstallation(productId)}
                className="text-[12px] text-[var(--primary-brand)] hover:underline mt-1 ml-12"
              >
                + добавить монтаж за {installationPrice.toLocaleString('ru-RU')} ₽
              </button>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  updateQuantity(productId, withInstallation, Math.max(1, quantity - 1))
                }
                disabled={quantity <= 1}
                className="w-8 h-8 flex items-center justify-center border border-[var(--border-color)] rounded-lg hover:bg-[var(--bg-base)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Minus className="w-4 h-4" />
              </button>

              <span className="text-[16px] font-medium text-[var(--text-primary)] w-8 text-center">
                {quantity}
              </span>

              <button
                onClick={() => updateQuantity(productId, withInstallation, quantity + 1)}
                className="w-8 h-8 flex items-center justify-center border border-[var(--border-color)] rounded-lg hover:bg-[var(--bg-base)]"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="text-[20px] font-bold text-[var(--text-primary)]">
              {totalPrice.toLocaleString('ru-RU')} ₽
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
