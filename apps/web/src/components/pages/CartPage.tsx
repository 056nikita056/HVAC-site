'use client';

import { useRouter } from 'next/navigation';

import { CartEmpty } from '@/components/cart/CartEmpty';
import { CartItem } from '@/components/cart/CartItem';
import { OrderSummary } from '@/components/cart/OrderSummary';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import {
  useCartInstallationTotal,
  useCartStore,
  useCartTotalItems,
  useCartTotalPrice
} from '@/store/cartStore';

export default function CartPage() {
  const router = useRouter();
  const cartItems = useCartStore((state) => state.items);
  const totalItems = useCartTotalItems();
  const total = useCartTotalPrice();
  const installationTotal = useCartInstallationTotal();
  const itemsTotal = total - installationTotal;
  const deliveryFee = 0;
  const discount = 0;
  const monthlyPayment = Math.round(total / 12);

  const isEmpty = cartItems.length === 0;

  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      <div className="max-w-[1240px] mx-auto px-6 py-8">
        <Breadcrumbs
          items={[
            { label: 'Главная', href: '/' },
            { label: 'Корзина' },
          ]}
          className="mb-6"
        />

        <h1 className="text-[32px] md:text-[40px] font-bold text-[var(--text-primary)] mb-8">
          Корзина {!isEmpty && `(${totalItems} ${totalItems === 1 ? 'товар' : totalItems < 5 ? 'товара' : 'товаров'})`}
        </h1>

        {isEmpty ? (
          <CartEmpty
            onGoToCatalog={() => router.push('/catalog/split')}
            onTakeQuiz={() => {}}
          />
        ) : (
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-8 space-y-4">
              {cartItems.map((item) => (
                <CartItem
                  key={`${item.productId}-${item.withInstallation ? 'install' : 'equipment'}`}
                  {...item}
                />
              ))}
            </div>

            <div className="md:col-span-4">
              <OrderSummary
                itemsCount={totalItems}
                itemsTotal={itemsTotal}
                installationTotal={installationTotal}
                deliveryFee={deliveryFee}
                discount={discount}
                total={total}
                monthlyPayment={monthlyPayment}
                onCheckout={() => router.push('/checkout')}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
