'use client';

import { useState } from 'react';
import { Search, Filter, Calendar } from 'lucide-react';
import { AdminTable } from '@/components/admin/AdminTable';
import { StatusBadge, OrderStatus } from '@/components/admin/StatusBadge';
import { OrderDetailDrawer } from '@/components/admin/OrderDetailDrawer';

interface Order {
  id: string;
  number: string;
  client: string;
  phone: string;
  items: string;
  total: number;
  installation?: string;
  status: OrderStatus;
  payment: 'pending' | 'paid' | 'refunded';
  date: string;
}

export default function OrdersList() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const orders: Order[] = [
    {
      id: '1',
      number: 'ORD-142',
      client: 'Иванов А.',
      phone: '+7 (952) 123-45-67',
      items: 'Mitsubishi Electric MSZ-LN25VG × 1',
      total: 97000,
      installation: '21 мая, 10:00',
      status: 'new',
      payment: 'pending',
      date: '16.05.2026 14:32',
    },
    {
      id: '2',
      number: 'ORD-141',
      client: 'Сидорова М.',
      phone: '+7 (912) 456-78-90',
      items: 'Hisense AS-09UW × 1',
      total: 63500,
      installation: '22 мая, 14:00',
      status: 'paid',
      payment: 'paid',
      date: '16.05.2026 11:15',
    },
    {
      id: '3',
      number: 'ORD-140',
      client: 'ООО Техснаб',
      phone: '+7 (3452) 77-88-99',
      items: 'Daikin FTXB25 × 2',
      total: 156000,
      installation: '—',
      status: 'confirmed',
      payment: 'pending',
      date: '16.05.2026 10:02',
    },
    {
      id: '4',
      number: 'ORD-139',
      client: 'Петрова О.',
      phone: '+7 (922) 333-44-55',
      items: 'Gree GWH09AAB × 1',
      total: 45000,
      installation: '23 мая, 14:00',
      status: 'assembling',
      payment: 'paid',
      date: '15.05.2026 09:45',
    },
    {
      id: '5',
      number: 'ORD-138',
      client: 'Козлов В.',
      phone: '+7 (932) 666-77-88',
      items: 'Mitsubishi Electric MSZ-AP35VG × 1',
      total: 82000,
      installation: '20 мая, 10:00',
      status: 'delivered',
      payment: 'paid',
      date: '14.05.2026 16:20',
    },
  ];

  const columns = [
    { key: 'number', label: '№ заказа', width: '110px', sortable: true },
    { key: 'client', label: 'Клиент', width: '150px' },
    { key: 'phone', label: 'Телефон', width: '140px' },
    { key: 'items', label: 'Товары', width: '250px' },
    {
      key: 'total',
      label: 'Сумма',
      width: '120px',
      sortable: true,
      render: (row: Order) => (
        <span className="font-semibold">{row.total.toLocaleString('ru-RU')} ₽</span>
      ),
    },
    { key: 'installation', label: 'Монтаж', width: '130px' },
    {
      key: 'status',
      label: 'Статус',
      width: '140px',
      render: (row: Order) => <StatusBadge status={row.status} size="sm" />,
    },
    {
      key: 'payment',
      label: 'Оплата',
      width: '100px',
      render: (row: Order) => (
        <span
          className={`text-[13px] font-medium ${
            row.payment === 'paid'
              ? 'text-[var(--success)]'
              : row.payment === 'refunded'
              ? 'text-[var(--error)]'
              : 'text-[var(--text-muted)]'
          }`}
        >
          {row.payment === 'paid' ? 'Оплачен' : row.payment === 'refunded' ? 'Возврат' : 'Ожидает'}
        </span>
      ),
    },
    { key: 'date', label: 'Дата', width: '140px', sortable: true },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-[28px] font-bold text-[var(--text-primary)]">Заказы</h1>
        <p className="text-[14px] text-[var(--text-secondary)] mt-1">
          Управление заказами и отслеживание статусов
        </p>
      </div>

      {/* Filters Row */}
      <div className="bg-white rounded-xl border border-[var(--border-color)] shadow-sm p-4">
        <div className="flex flex-wrap gap-3">
          {/* Search */}
          <div className="flex-1 min-w-[240px] relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder="Поиск по номеру или телефону"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-[40px] pl-10 pr-4 bg-[var(--bg-base)] border border-[var(--border-color)] rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-[var(--primary-brand)] focus:border-transparent"
            />
          </div>

          {/* Status Filter */}
          <select className="h-[40px] px-4 bg-[var(--bg-base)] border border-[var(--border-color)] rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-[var(--primary-brand)] focus:border-transparent">
            <option>Все статусы</option>
            <option>Новый</option>
            <option>Подтверждён</option>
            <option>Оплачен</option>
            <option>Собирается</option>
            <option>Доставлен</option>
            <option>Смонтирован</option>
            <option>Закрыт</option>
            <option>Отменён</option>
          </select>

          {/* Payment Filter */}
          <select className="h-[40px] px-4 bg-[var(--bg-base)] border border-[var(--border-color)] rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-[var(--primary-brand)] focus:border-transparent">
            <option>Все оплаты</option>
            <option>Оплачен</option>
            <option>Ожидает</option>
            <option>Возврат</option>
          </select>

          {/* Installation Filter */}
          <select className="h-[40px] px-4 bg-[var(--bg-base)] border border-[var(--border-color)] rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-[var(--primary-brand)] focus:border-transparent">
            <option>С монтажом</option>
            <option>Все</option>
            <option>Да</option>
            <option>Нет</option>
          </select>

          {/* Date Range */}
          <button className="h-[40px] px-4 bg-[var(--bg-base)] border border-[var(--border-color)] rounded-lg text-[14px] hover:bg-white transition-colors flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            21.05–27.05
          </button>
        </div>
      </div>

      {/* Table */}
      <AdminTable
        columns={columns}
        data={orders}
        keyExtractor={(row) => row.id}
        onRowClick={(row) => setSelectedOrder(row)}
      />

      {/* Pagination */}
      <div className="bg-white rounded-xl border border-[var(--border-color)] shadow-sm px-6 py-4 flex items-center justify-between">
        <div className="text-[14px] text-[var(--text-secondary)]">
          Показано 1–20 из 143 заказов
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 text-[14px] border border-[var(--border-color)] rounded-lg hover:bg-[var(--bg-base)] transition-colors">
            ← Пред.
          </button>
          <button className="px-3 py-1.5 text-[14px] bg-[var(--primary-brand)] text-white rounded-lg">
            1
          </button>
          <button className="px-3 py-1.5 text-[14px] border border-[var(--border-color)] rounded-lg hover:bg-[var(--bg-base)] transition-colors">
            2
          </button>
          <button className="px-3 py-1.5 text-[14px] border border-[var(--border-color)] rounded-lg hover:bg-[var(--bg-base)] transition-colors">
            3
          </button>
          <span className="px-2 text-[var(--text-muted)]">...</span>
          <button className="px-3 py-1.5 text-[14px] border border-[var(--border-color)] rounded-lg hover:bg-[var(--bg-base)] transition-colors">
            8
          </button>
          <button className="px-3 py-1.5 text-[14px] border border-[var(--border-color)] rounded-lg hover:bg-[var(--bg-base)] transition-colors">
            След. →
          </button>
        </div>
      </div>

      {/* Order Detail Drawer */}
      {selectedOrder && (
        <OrderDetailDrawer
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}
    </div>
  );
}
