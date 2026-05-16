"use client";

import { ShoppingBag, Wrench, Calendar, FileText } from 'lucide-react';
import { KPICard } from '@/components/admin/KPICard';
import { AdminTable } from '@/components/admin/AdminTable';
import { StatusBadge, OrderStatus } from '@/components/admin/StatusBadge';
import { Button } from '@/components/ui/primitives/Button';

interface Order {
  id: string;
  number: string;
  client: string;
  total: number;
  status: OrderStatus;
  installation?: string;
  time: string;
}

interface Installation {
  time: string;
  team: string;
  client: string;
  address: string;
  product: string;
}

export default function Dashboard() {
  const recentOrders: Order[] = [
    {
      id: '1',
      number: 'ORD-142',
      client: 'Иванов А.',
      total: 97000,
      status: 'new',
      installation: '21 мая',
      time: '14:32',
    },
    {
      id: '2',
      number: 'ORD-141',
      client: 'Сидорова М.',
      total: 63500,
      status: 'paid',
      installation: '22 мая',
      time: '11:15',
    },
    {
      id: '3',
      number: 'ORD-140',
      client: 'ООО Техснаб',
      total: 156000,
      status: 'confirmed',
      installation: '—',
      time: '10:02',
    },
    {
      id: '4',
      number: 'ORD-139',
      client: 'Петрова О.',
      total: 45000,
      status: 'assembling',
      installation: '23 мая',
      time: '09:45',
    },
    {
      id: '5',
      number: 'ORD-138',
      client: 'Козлов В.',
      total: 82000,
      status: 'delivered',
      installation: '20 мая',
      time: 'Вчера',
    },
  ];

  const upcomingInstallations: Installation[] = [
    {
      time: '10:00–13:00',
      team: 'Бригада №1',
      client: 'Иванов А.',
      address: 'ул. Ленина, 45',
      product: 'MSZ-LN25VG',
    },
    {
      time: '14:00–17:00',
      team: 'Бригада №2',
      client: 'Петрова О.',
      address: 'ул. Мельникайте, 123',
      product: 'AS-09UW',
    },
  ];

  const tomorrowInstallations: Installation[] = [
    {
      time: '10:00–13:00',
      team: 'Бригада №1',
      client: 'Сидорова М.',
      address: 'ул. Республики, 78',
      product: 'Daikin FTXB25',
    },
  ];

  const orderColumns = [
    { key: 'number', label: '№', width: '100px' },
    { key: 'client', label: 'Клиент', width: '150px' },
    {
      key: 'total',
      label: 'Сумма',
      width: '120px',
      render: (row: Order) => `${row.total.toLocaleString('ru-RU')} ₽`,
    },
    {
      key: 'status',
      label: 'Статус',
      width: '140px',
      render: (row: Order) => <StatusBadge status={row.status} size="sm" />,
    },
    { key: 'installation', label: 'Монтаж', width: '100px' },
    { key: 'time', label: 'Дата', width: '100px' },
    {
      key: 'actions',
      label: 'Действия',
      width: '100px',
      render: () => (
        <Button variant="ghost" size="sm">
          Открыть
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-[28px] font-bold text-[var(--text-primary)]">Дашборд</h1>
        <p className="text-[14px] text-[var(--text-secondary)] mt-1">
          Обзор текущей ситуации
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          icon={<ShoppingBag className="w-6 h-6" />}
          iconBg="bg-[var(--accent-cta)]"
          value={12}
          label="Новых заказов сегодня"
          trend={{ value: 3, direction: 'up', label: 'vs вчера' }}
        />
        <KPICard
          icon={<Wrench className="w-6 h-6" />}
          iconBg="bg-[var(--primary-brand)]"
          value={8}
          label="Ожидают монтажа"
          trend={{ value: 0, direction: 'neutral', label: 'в ближайшие 7 дней' }}
        />
        <KPICard
          icon={<Calendar className="w-6 h-6" />}
          iconBg="bg-[var(--success)]"
          value={23}
          label="Свободных слотов"
          trend={{ value: 0, direction: 'neutral', label: 'следующие 7 дней' }}
        />
        <KPICard
          icon={<FileText className="w-6 h-6" />}
          iconBg="bg-[#F59E0B]"
          value={5}
          label="Новых заявок"
          trend={{ value: 2, direction: 'up', label: 'vs вчера' }}
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders - 2 cols */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[20px] font-semibold text-[var(--text-primary)]">
              Последние заказы
            </h2>
            <Button variant="ghost" size="sm">
              Все заказы →
            </Button>
          </div>

          <AdminTable
            columns={orderColumns}
            data={recentOrders}
            keyExtractor={(row) => row.id}
          />
        </div>

        {/* Upcoming Installations - 1 col */}
        <div className="space-y-4">
          <h2 className="text-[20px] font-semibold text-[var(--text-primary)]">
            Предстоящие монтажи
          </h2>

          <div className="bg-white rounded-xl border border-[var(--border-color)] shadow-sm p-4 space-y-4">
            {/* Today */}
            <div>
              <div className="text-[14px] font-semibold text-[var(--text-primary)] mb-3">
                Сегодня
              </div>
              <div className="space-y-3">
                {upcomingInstallations.map((installation, index) => (
                  <div
                    key={index}
                    className="p-3 bg-[var(--bg-base)] rounded-lg border-l-4 border-[var(--primary-brand)]"
                  >
                    <div className="text-[13px] font-semibold text-[var(--text-primary)] mb-1">
                      {installation.time}
                    </div>
                    <div className="text-[12px] text-[var(--text-secondary)] space-y-0.5">
                      <div>{installation.team} · {installation.client}</div>
                      <div>{installation.address}</div>
                      <div className="font-medium text-[var(--text-primary)]">
                        {installation.product}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tomorrow */}
            <div>
              <div className="text-[14px] font-semibold text-[var(--text-primary)] mb-3">
                Завтра
              </div>
              <div className="space-y-3">
                {tomorrowInstallations.map((installation, index) => (
                  <div
                    key={index}
                    className="p-3 bg-[var(--bg-base)] rounded-lg border-l-4 border-[var(--text-muted)]"
                  >
                    <div className="text-[13px] font-semibold text-[var(--text-primary)] mb-1">
                      {installation.time}
                    </div>
                    <div className="text-[12px] text-[var(--text-secondary)] space-y-0.5">
                      <div>{installation.team} · {installation.client}</div>
                      <div>{installation.address}</div>
                      <div className="font-medium text-[var(--text-primary)]">
                        {installation.product}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
