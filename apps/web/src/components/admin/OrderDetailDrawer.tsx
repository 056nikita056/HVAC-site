'use client';

import { X, Phone, Mail, User, Calendar, CreditCard, Printer } from 'lucide-react';
import { StatusBadge, OrderStatus } from '@/components/admin/StatusBadge';
import { Button } from '@/components/ui/primitives/Button';

interface Order {
  id: string;
  number: string;
  client: string;
  phone: string;
  total: number;
  status: OrderStatus;
}

interface OrderDetailDrawerProps {
  order: Order;
  onClose: () => void;
}

export function OrderDetailDrawer({ order, onClose }: OrderDetailDrawerProps) {
  const statusTimeline: OrderStatus[] = ['new', 'confirmed', 'paid', 'assembling', 'delivered', 'installed', 'closed'];
  const currentStatusIndex = statusTimeline.indexOf(order.status);

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-60 z-40"
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className="fixed top-0 right-0 bottom-0 w-[720px] bg-white z-50 shadow-2xl overflow-y-auto"
        style={{ animation: 'slideInRight 0.3s ease-out' }}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-[var(--border-color)] px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <h2 className="text-[20px] font-bold text-[var(--text-primary)]">
              Заказ №{order.number}
            </h2>
            <StatusBadge status={order.status} />
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg hover:bg-[var(--bg-base)] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Status Timeline */}
          <div className="bg-[var(--bg-base)] rounded-xl p-4">
            <div className="flex items-center justify-between">
              {statusTimeline.map((status, index) => (
                <div key={status} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-semibold ${
                        index <= currentStatusIndex
                          ? 'bg-[var(--primary-brand)] text-white'
                          : 'bg-white border-2 border-[var(--border-color)] text-[var(--text-muted)]'
                      }`}
                    >
                      {index < currentStatusIndex ? '✓' : index + 1}
                    </div>
                    <div className={`text-[10px] mt-1 text-center ${index <= currentStatusIndex ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'}`}>
                      <StatusBadge status={status} size="sm" />
                    </div>
                  </div>
                  {index < statusTimeline.length - 1 && (
                    <div
                      className={`h-0.5 flex-1 ${
                        index < currentStatusIndex
                          ? 'bg-[var(--primary-brand)]'
                          : 'bg-[var(--border-color)]'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Client Card */}
          <div className="bg-white rounded-xl border border-[var(--border-color)] p-4">
            <h3 className="text-[16px] font-semibold text-[var(--text-primary)] mb-3">
              Клиент
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-[var(--text-muted)]" />
                <span className="text-[15px] text-[var(--text-primary)]">{order.client}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[var(--text-muted)]" />
                <a href={`tel:${order.phone}`} className="text-[15px] text-[var(--primary-brand)] hover:underline">
                  {order.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[var(--text-muted)]" />
                <span className="text-[15px] text-[var(--text-primary)]">ivan@mail.ru</span>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button variant="secondary" size="sm" className="flex-1">
                <Phone className="w-4 h-4 mr-2" />
                Позвонить
              </Button>
              <Button variant="secondary" size="sm" className="flex-1">
                <Mail className="w-4 h-4 mr-2" />
                Написать
              </Button>
              <Button variant="ghost" size="sm">
                История клиента →
              </Button>
            </div>
          </div>

          {/* Order Items */}
          <div className="bg-white rounded-xl border border-[var(--border-color)] p-4">
            <h3 className="text-[16px] font-semibold text-[var(--text-primary)] mb-3">
              Товары
            </h3>
            <div className="space-y-3 mb-4 pb-4 border-b border-[var(--border-color)]">
              <div className="flex gap-3">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-[15px] font-medium text-[var(--text-primary)]">
                    Mitsubishi Electric MSZ-LN25VG × 1
                  </p>
                  <p className="text-[13px] text-[var(--text-secondary)]">с монтажом</p>
                </div>
                <div className="text-[15px] font-semibold text-[var(--text-primary)]">
                  67 500 ₽
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-[15px] font-medium text-[var(--text-primary)]">
                    Hisense AS-09UW × 1
                  </p>
                  <p className="text-[13px] text-[var(--text-secondary)]">без монтажа</p>
                </div>
                <div className="text-[15px] font-semibold text-[var(--text-primary)]">
                  30 500 ₽
                </div>
              </div>
            </div>
            <div className="space-y-2 text-[15px]">
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Оборудование:</span>
                <span className="text-[var(--text-primary)]">85 000 ₽</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Монтаж:</span>
                <span className="text-[var(--text-primary)]">12 000 ₽</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[var(--border-color)]">
                <span className="font-semibold text-[var(--text-primary)]">ИТОГО:</span>
                <span className="text-[20px] font-bold text-[var(--text-primary)]">
                  {order.total.toLocaleString('ru-RU')} ₽
                </span>
              </div>
            </div>
          </div>

          {/* Delivery */}
          <div className="bg-white rounded-xl border border-[var(--border-color)] p-4">
            <h3 className="text-[16px] font-semibold text-[var(--text-primary)] mb-3">
              Доставка
            </h3>
            <p className="text-[15px] text-[var(--text-primary)]">
              Курьер: г. Тюмень, ул. Ленина, 45, кв. 12, 4 этаж, есть лифт
            </p>
          </div>

          {/* Installation Slot */}
          <div className="bg-white rounded-xl border border-[var(--border-color)] p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                Монтаж
              </h3>
              <Button variant="ghost" size="sm">
                Изменить слот
              </Button>
            </div>
            <div className="flex items-center gap-3 p-3 bg-[var(--primary-light)] rounded-lg">
              <Calendar className="w-5 h-5 text-[var(--primary-brand)]" />
              <div>
                <p className="text-[15px] font-medium text-[var(--text-primary)]">
                  Среда, 21 мая 2026 · 10:00–13:00
                </p>
                <p className="text-[13px] text-[var(--text-secondary)]">Бригада №1</p>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-xl border border-[var(--border-color)] p-4">
            <h3 className="text-[16px] font-semibold text-[var(--text-primary)] mb-3">
              Оплата
            </h3>
            <div className="flex items-center gap-3 p-3 bg-[var(--success-light)] rounded-lg">
              <CreditCard className="w-5 h-5 text-[var(--success)]" />
              <div className="flex-1">
                <p className="text-[15px] font-medium text-[var(--text-primary)]">
                  Онлайн картой · Оплачен 14:35
                </p>
                <p className="text-[13px] text-[var(--text-secondary)]">
                  Сумма: {order.total.toLocaleString('ru-RU')} ₽
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <div className="flex gap-3">
              <select className="flex-1 h-[40px] px-4 bg-white border border-[var(--border-color)] rounded-lg text-[14px]">
                <option>Изменить статус</option>
                <option>Подтверждён</option>
                <option>Оплачен</option>
                <option>Собирается</option>
                <option>Доставлен</option>
                <option>Смонтирован</option>
                <option>Закрыт</option>
              </select>
              <Button variant="primary" size="md">
                Сохранить
              </Button>
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" size="md" className="flex-1">
                <Printer className="w-4 h-4 mr-2" />
                Печать накладной
              </Button>
              <Button variant="danger" size="md">
                Отменить заказ
              </Button>
            </div>
          </div>

          {/* Status History */}
          <div className="bg-[var(--bg-base)] rounded-xl p-4">
            <h3 className="text-[14px] font-semibold text-[var(--text-primary)] mb-3">
              История статусов
            </h3>
            <div className="space-y-2 text-[13px]">
              <div className="text-[var(--text-secondary)]">
                14:30 — Создан
              </div>
              <div className="text-[var(--text-secondary)]">
                14:32 — Новый <span className="text-[var(--text-muted)]">[система]</span>
              </div>
              <div className="text-[var(--text-secondary)]">
                14:45 — Подтверждён <span className="text-[var(--text-muted)]">[Анна К.]</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
