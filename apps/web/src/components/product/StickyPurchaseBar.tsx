'use client';

import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/primitives/Button';

interface StickyPurchaseBarProps {
  price: number;
  installationPrice?: number;
  withInstallation?: boolean;
  isVisible: boolean;
  onAddToCart?: () => void;
}

export function StickyPurchaseBar({
  price,
  installationPrice = 0,
  withInstallation = false,
  isVisible,
  onAddToCart,
}: StickyPurchaseBarProps) {
  const totalPrice = withInstallation ? price + installationPrice : price;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-[var(--border-color)] shadow-lg transition-transform duration-300 md:hidden ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
      style={{
        paddingBottom: 'env(safe-area-inset-bottom)',
        animation: isVisible ? 'slideInUp 0.3s ease-out' : 'none',
      }}
    >
      <div className="flex items-center justify-between px-4 h-[56px]">
        {/* Price */}
        <div className="flex-1">
          <div className="text-[18px] font-bold text-[var(--text-primary)]">
            {totalPrice.toLocaleString('ru-RU')} ₽
          </div>
          {withInstallation && (
            <div className="text-[12px] text-[var(--text-secondary)]">
              с монтажом
            </div>
          )}
        </div>

        {/* Add to Cart Button */}
        <Button
          variant="primary"
          size="md"
          onClick={onAddToCart}
          className="flex items-center gap-2"
        >
          <ShoppingCart className="w-4 h-4" />
          В корзину
        </Button>
      </div>
    </div>
  );
}
