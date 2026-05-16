'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Truck, Building2, Globe, CreditCard, Smartphone, Wallet, Landmark } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Input } from '@/components/ui/primitives/Input';
import { PhoneInput } from '@/components/ui/primitives/PhoneInput';
import { Textarea } from '@/components/ui/primitives/Textarea';
import { Checkbox } from '@/components/ui/primitives/Checkbox';
import { Button } from '@/components/ui/primitives/Button';
import { DeliveryRadioCard } from '@/components/checkout/DeliveryRadioCard';
import { PaymentRadioCard } from '@/components/checkout/PaymentRadioCard';
import { MiniOrderSummary } from '@/components/checkout/MiniOrderSummary';

export default function CheckoutPage() {
  const router = useRouter();
  const [deliveryMethod, setDeliveryMethod] = useState('courier');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [selectedDate, setSelectedDate] = useState('2026-05-21');
  const [selectedTime, setSelectedTime] = useState('10:00-13:00');
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const orderItems = [
    {
      id: 1,
      image: '/images/product-mitsubishi-msz-ln25vg.jpg',
      name: 'Mitsubishi Electric MSZ-LN25VG',
      withInstallation: true,
      price: 67500,
    },
    {
      id: 2,
      image: '/images/product-hisense-as09uw.jpg',
      name: 'Hisense AS-09UW4SVETG',
      withInstallation: false,
      price: 30500,
    },
  ];

  const itemsTotal = 86000;
  const installationTotal = 12000;
  const total = 97000;

  const dates = [
    { date: '2026-05-20', label: 'Вт 20 мая' },
    { date: '2026-05-21', label: 'Ср 21 мая' },
    { date: '2026-05-22', label: 'Чт 22 мая' },
    { date: '2026-05-23', label: 'Пт 23 мая' },
    { date: '2026-05-24', label: 'Сб 24 мая' },
    { date: '2026-05-25', label: 'Вс 25 мая' },
  ];

  const timeSlots = [
    { value: '10:00-13:00', label: '10:00–13:00', available: true },
    { value: '14:00-17:00', label: '14:00–17:00', available: true },
    { value: '17:00-20:00', label: '17:00–20:00', available: false },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedToTerms) {
      alert('Необходимо согласиться с условиями оферты');
      return;
    }
    router.push('/order/success/ORD-2026-00142');
  };

  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      <div className="max-w-[1240px] mx-auto px-6 py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: 'Главная', href: '/' },
            { label: 'Корзина', href: '/cart' },
            { label: 'Оформление заказа' },
          ]}
          className="mb-6"
        />

        {/* Page Title */}
        <h1 className="text-[32px] md:text-[40px] font-bold text-[var(--text-primary)] mb-8">
          Оформление заказа
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-12 gap-8">
            {/* Form */}
            <div className="md:col-span-7 space-y-8">
              {/* Section 1: Contact Data */}
              <section className="bg-white rounded-xl p-6 border border-[var(--border-color)]">
                <h2 className="text-[18px] font-semibold text-[var(--text-primary)] mb-4">
                  Контактные данные
                </h2>
                <div className="space-y-4">
                  <Input label="Ваше имя *" placeholder="Иван Иванов" required />
                  <PhoneInput label="Номер телефона *" />
                  <Input label="Email (необязательно)" type="email" placeholder="ivan@example.com" />
                </div>
              </section>

              {/* Section 2: Delivery */}
              <section className="bg-white rounded-xl p-6 border border-[var(--border-color)]">
                <h2 className="text-[18px] font-semibold text-[var(--text-primary)] mb-4">
                  Способ доставки
                </h2>

                <div className="space-y-3 mb-4">
                  <DeliveryRadioCard
                    id="courier"
                    name="delivery"
                    icon={<Truck className="w-5 h-5 text-[var(--primary-brand)]" />}
                    title="Курьер по Тюмени"
                    description="Бесплатно при заказе с монтажом"
                    checked={deliveryMethod === 'courier'}
                    onChange={() => setDeliveryMethod('courier')}
                  />

                  <DeliveryRadioCard
                    id="pickup"
                    name="delivery"
                    icon={<Building2 className="w-5 h-5 text-[var(--primary-brand)]" />}
                    title="Самовывоз"
                    description="г. Тюмень, ул. Мельникайте, 123. Пн–Вс 9:00–21:00"
                    checked={deliveryMethod === 'pickup'}
                    onChange={() => setDeliveryMethod('pickup')}
                  />

                  <DeliveryRadioCard
                    id="region"
                    name="delivery"
                    icon={<Globe className="w-5 h-5 text-[var(--primary-brand)]" />}
                    title="Доставка по области"
                    description="Уточняется менеджером"
                    checked={deliveryMethod === 'region'}
                    onChange={() => setDeliveryMethod('region')}
                  />
                </div>

                {deliveryMethod === 'courier' && (
                  <div className="space-y-4 pt-4 border-t border-[var(--border-color)]">
                    <Input label="Улица *" placeholder="Введите название улицы" required />
                    <div className="grid grid-cols-3 gap-3">
                      <Input label="Дом *" placeholder="123" required />
                      <Input label="Кв." placeholder="45" />
                      <Input label="Этаж" placeholder="5" />
                    </div>
                    <Checkbox label="Есть лифт" />
                  </div>
                )}
              </section>

              {/* Section 3: Installation */}
              <section className="bg-white rounded-xl p-6 border border-[var(--border-color)]">
                <h2 className="text-[18px] font-semibold text-[var(--text-primary)] mb-2">
                  Монтаж кондиционера
                </h2>
                <p className="text-[14px] text-[var(--text-secondary)] mb-4">
                  У вас 1 товар с монтажом — выберите удобное время.
                </p>

                {/* Date Picker */}
                <div className="mb-4">
                  <label className="block text-[14px] font-medium text-[var(--text-primary)] mb-2">
                    Дата монтажа
                  </label>
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {dates.map((d) => (
                      <button
                        key={d.date}
                        type="button"
                        onClick={() => setSelectedDate(d.date)}
                        className={`flex-shrink-0 px-4 py-2 rounded-lg text-[14px] font-medium transition-all ${
                          selectedDate === d.date
                            ? 'bg-[var(--primary-brand)] text-white'
                            : 'bg-[var(--bg-base)] text-[var(--text-primary)] hover:bg-[var(--primary-light)]'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slots */}
                <div className="mb-4">
                  <label className="block text-[14px] font-medium text-[var(--text-primary)] mb-2">
                    Время
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.value}
                        type="button"
                        disabled={!slot.available}
                        onClick={() => slot.available && setSelectedTime(slot.value)}
                        className={`px-4 py-3 rounded-lg text-[14px] font-medium transition-all ${
                          selectedTime === slot.value
                            ? 'bg-[var(--primary-brand)] text-white'
                            : slot.available
                            ? 'bg-[var(--bg-base)] text-[var(--text-primary)] hover:bg-[var(--primary-light)]'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {slot.label}
                        {!slot.available && <div className="text-[12px]">занято</div>}
                      </button>
                    ))}
                  </div>
                </div>

                <Textarea
                  label="Комментарий по объекту"
                  placeholder="Тип стен (кирпич/монолит), где планируете внешний блок, высота потолков..."
                  rows={3}
                />
              </section>

              {/* Section 4: Payment */}
              <section className="bg-white rounded-xl p-6 border border-[var(--border-color)]">
                <h2 className="text-[18px] font-semibold text-[var(--text-primary)] mb-4">
                  Оплата
                </h2>

                <div className="space-y-3">
                  <PaymentRadioCard
                    id="card"
                    name="payment"
                    icon={<CreditCard className="w-5 h-5" />}
                    title="Онлайн картой"
                    description="Visa, Mastercard, МИР. Безопасный шлюз"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                  />

                  <PaymentRadioCard
                    id="sbp"
                    name="payment"
                    icon={<Smartphone className="w-5 h-5" />}
                    title="СБП"
                    description="Оплата через любой банк по QR-коду. Мгновенно"
                    checked={paymentMethod === 'sbp'}
                    onChange={() => setPaymentMethod('sbp')}
                  />

                  <PaymentRadioCard
                    id="cash"
                    name="payment"
                    icon={<Wallet className="w-5 h-5" />}
                    title="Наличными"
                    description="При получении / самовывозе (без монтажа)"
                    checked={paymentMethod === 'cash'}
                    onChange={() => setPaymentMethod('cash')}
                  />

                  <PaymentRadioCard
                    id="installment"
                    name="payment"
                    icon={<Landmark className="w-5 h-5" />}
                    title="Рассрочка 0%"
                    description="12 мес. от 8 083 ₽/мес"
                    checked={paymentMethod === 'installment'}
                    onChange={() => setPaymentMethod('installment')}
                  />
                </div>
              </section>

              {/* Agreement + Submit */}
              <section className="bg-white rounded-xl p-6 border border-[var(--border-color)]">
                <Checkbox
                  label="Я согласен с условиями оферты и политикой конфиденциальности"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full mt-4"
                  disabled={!agreedToTerms}
                >
                  Оформить заказ — {total.toLocaleString('ru-RU')} ₽
                </Button>

                <p className="text-[12px] text-[var(--text-muted)] text-center mt-3">
                  Нажимая «Оформить заказ», вы принимаете условия публичной оферты
                </p>
              </section>
            </div>

            {/* Mini Summary */}
            <div className="md:col-span-5">
              <MiniOrderSummary
                items={orderItems}
                itemsTotal={itemsTotal}
                installationTotal={installationTotal}
                total={total}
                installationDate="ср, 21 мая, 10:00–13:00"
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
