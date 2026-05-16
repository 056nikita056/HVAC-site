'use client';

import type { MouseEvent } from 'react';

import { ImageWithFallback } from '@/components/ui/primitives/ImageWithFallback';
import { Badge } from '@/components/ui/primitives/Badge';
import { Button } from '@/components/ui/primitives/Button';
import { type CartProduct, useCartStore } from '@/store/cartStore';

interface ProductCardProps {
  variant?: 'catalog' | 'recommendation' | 'mini';
  productId?: number;
  slug?: string;
  image: string;
  brand: string;
  name: string;
  area?: string;
  price?: number;
  priceFrom?: string;
  priceWithInstall: string;
  priceWithInstallValue?: number;
  priceMonthly?: string;
  badges?: Array<'hit' | 'new' | 'discount' | 'winter' | 'quiet' | 'in-stock' | 'on-order' | 'with-install'>;
  discount?: string;
  className?: string;
  onAddToCart?: (event: MouseEvent<HTMLButtonElement>) => void;
}

const parseCurrencyValue = (value?: string) => {
  const parsed = Number(value?.replace(/[^\d]/g, '') ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-zа-я0-9]+/gi, '-')
    .replace(/^-+|-+$/g, '');

const createProductId = (value: string) =>
  Array.from(value).reduce((hash, char) => {
    return (hash * 31 + char.charCodeAt(0)) % 1000000007;
  }, 7);

export function ProductCard({
  variant = 'catalog',
  productId,
  slug,
  image,
  brand,
  name,
  area,
  price,
  priceFrom,
  priceWithInstall,
  priceWithInstallValue,
  priceMonthly,
  badges = [],
  discount,
  className = '',
  onAddToCart,
}: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);

  const handleAddToCart = (event: MouseEvent<HTMLButtonElement>) => {
    const parsedPriceWithInstall =
      priceWithInstallValue ?? parseCurrencyValue(priceWithInstall);
    const parsedEquipmentPrice =
      price ??
      (priceFrom?.includes('Оборудование')
        ? parseCurrencyValue(priceFrom)
        : Math.max(parsedPriceWithInstall - 12000, 0));
    const cartProduct: CartProduct = {
      productId: productId ?? createProductId(`${brand}-${name}`),
      slug: slug ?? slugify(`${brand}-${name}`),
      name: `${brand} ${name}`.trim(),
      imageUrl: image,
      price: parsedEquipmentPrice || parsedPriceWithInstall,
      priceWithInstall: parsedPriceWithInstall || parsedEquipmentPrice,
    };

    addItem(cartProduct, true);
    openCart();
    onAddToCart?.(event);
  };

  if (variant === 'recommendation') {
    return (
      <div className={`flex gap-3 p-3 bg-white border border-[var(--border-color)] rounded-lg hover:shadow-[var(--shadow-hover)] transition-shadow duration-200 ${className}`}>
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-20 h-20 object-cover rounded-md flex-shrink-0"
          width={80}
          height={80}
          sizes="80px"
        />
        <div className="flex-1 min-w-0">
          <p className="text-[12px] text-[var(--text-muted)] mb-0.5">{brand}</p>
          <h4 className="text-[14px] font-medium text-[var(--text-primary)] line-clamp-2 mb-2">
            {name}
          </h4>
          <p className="text-[16px] font-semibold text-[var(--text-primary)] mb-2">
            {priceWithInstall}
          </p>
          <Button size="sm" onClick={handleAddToCart} className="w-full">
            В корзину
          </Button>
        </div>
      </div>
    );
  }

  if (variant === 'mini') {
    return (
      <div className={`flex gap-2 ${className}`}>
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-[60px] h-[60px] object-cover rounded-md flex-shrink-0"
          width={60}
          height={60}
          sizes="60px"
        />
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-medium text-[var(--text-primary)] truncate">
            {name}
          </p>
          <p className="text-[14px] font-semibold text-[var(--text-primary)] mt-0.5">
            {priceWithInstall}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white border border-[var(--border-color)] rounded-xl overflow-hidden hover:border-[var(--primary-brand)] hover:shadow-[var(--shadow-hover)] transition-all duration-200 group ${className}`}>
      <div className="relative h-[220px] bg-[#F8F9FA]">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover"
          width={360}
          height={300}
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
        />
        {badges.length > 0 && (
          <div className="absolute top-2 left-2 flex flex-wrap gap-1">
            {badges.map((badge, idx) => (
              <Badge key={idx} variant={badge}>
                {badge === 'hit' && 'Хит'}
                {badge === 'new' && 'Новинка'}
                {badge === 'discount' && `Скидка ${discount || ''}`}
                {badge === 'winter' && 'Зимний'}
                {badge === 'quiet' && 'Тихий'}
                {badge === 'in-stock' && 'В наличии'}
                {badge === 'on-order' && 'Под заказ'}
                {badge === 'with-install' && 'С монтажом'}
              </Badge>
            ))}
          </div>
        )}
      </div>

      <div className="p-4">
        <p className="text-[14px] text-[var(--text-muted)] mb-1">{brand}</p>
        <h3 className="text-[18px] font-medium text-[var(--text-primary)] line-clamp-2 mb-2 min-h-[54px]">
          {name}
        </h3>

        {area && (
          <p className="text-[14px] text-[var(--text-secondary)] mb-3">
            {area}
          </p>
        )}

        <div className="mb-4">
          {priceFrom && (
            <p className="text-[12px] text-[var(--text-muted)] line-through">
              {priceFrom}
            </p>
          )}
          <p className="text-[24px] font-bold text-[var(--text-primary)]">
            {priceWithInstall}
          </p>
          {priceMonthly && (
            <p className="text-[12px] text-[var(--text-muted)] mt-0.5">
              {priceMonthly}
            </p>
          )}
        </div>

        <Button
          variant="primary"
          size="md"
          className="w-full"
          onClick={handleAddToCart}
        >
          В корзину
        </Button>
      </div>
    </div>
  );
}
