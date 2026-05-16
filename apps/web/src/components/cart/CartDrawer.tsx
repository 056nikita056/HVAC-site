'use client';

import { X } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/primitives/Button';
import { ImageWithFallback } from '@/components/ui/primitives/ImageWithFallback';
import {
  useCartStore,
  useCartTotalItems,
  useCartTotalPrice
} from '@/store/cartStore';

export function CartDrawer() {
  const isOpen = useCartStore((state) => state.isOpen);
  const closeCart = useCartStore((state) => state.closeCart);
  const items = useCartStore((state) => state.items);
  const totalItems = useCartTotalItems();
  const total = useCartTotalPrice();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-60 z-40 hidden md:block"
        onClick={closeCart}
      />

      <div
        className={`fixed top-0 right-0 bottom-0 w-[420px] bg-white z-50 shadow-[var(--shadow-modal)] transform transition-transform duration-300 ease-out hidden md:block ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ animation: isOpen ? 'slideInRight 0.3s ease-out' : 'none' }}
      >
        <div className="flex items-center justify-between p-6 border-b border-[var(--border-color)]">
          <h2 className="text-[20px] font-bold text-[var(--text-primary)]">
            Корзина ({totalItems} {totalItems === 1 ? 'товар' : totalItems < 5 ? 'товара' : 'товаров'})
          </h2>
          <button
            onClick={closeCart}
            className="w-10 h-10 rounded-full hover:bg-[var(--bg-base)] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4" style={{ maxHeight: 'calc(100vh - 240px)' }}>
          {items.map((item) => (
            <div
              key={`${item.productId}-${item.withInstallation ? 'install' : 'equipment'}`}
              className="flex gap-3 pb-4 border-b border-[var(--border-color)]"
            >
              <div className="w-20 h-20 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  width={80}
                  height={80}
                  sizes="80px"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-medium text-[var(--text-primary)] line-clamp-2 mb-1">
                  {item.name}
                </p>
                <p className="text-[12px] text-[var(--text-muted)] mb-2">
                  {item.withInstallation ? 'с монтажом' : 'без монтажа'}
                </p>
                <p className="text-[16px] font-semibold text-[var(--text-primary)]">
                  {(item.withInstallation ? item.priceWithInstall : item.price).toLocaleString('ru-RU')} ₽
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-[var(--border-color)] p-6 bg-white">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[18px] font-semibold text-[var(--text-primary)]">
              Итого:
            </span>
            <span className="text-[24px] font-bold text-[var(--text-primary)]">
              {total.toLocaleString('ru-RU')} ₽
            </span>
          </div>

          <div className="space-y-3">
            <Link href="/checkout" onClick={closeCart}>
              <Button variant="primary" size="lg" className="w-full">
                Перейти к оформлению →
              </Button>
            </Link>
            <Button variant="ghost" size="lg" className="w-full" onClick={closeCart}>
              Продолжить покупки
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
