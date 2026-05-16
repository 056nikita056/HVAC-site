export type OrderStatus =
  | 'new'
  | 'confirmed'
  | 'paid'
  | 'assembling'
  | 'delivered'
  | 'installed'
  | 'closed'
  | 'cancelled';

interface StatusBadgeProps {
  status: OrderStatus;
  size?: 'sm' | 'md';
}

const statusConfig: Record<OrderStatus, { label: string; color: string; bg: string }> = {
  new: { label: 'Новый', color: 'text-[#F59E0B]', bg: 'bg-[#FFFBEB]' },
  confirmed: { label: 'Подтверждён', color: 'text-[#1A6FF0]', bg: 'bg-[#EEF4FF]' },
  paid: { label: 'Оплачен', color: 'text-[#18A558]', bg: 'bg-[#EDF7F2]' },
  assembling: { label: 'Собирается', color: 'text-[#9333EA]', bg: 'bg-[#FAF5FF]' },
  delivered: { label: 'Доставлен', color: 'text-[#14B8A6]', bg: 'bg-[#F0FDFA]' },
  installed: { label: 'Смонтирован', color: 'text-[#059669]', bg: 'bg-[#ECFDF5]' },
  closed: { label: 'Закрыт', color: 'text-[#6B7A8D]', bg: 'bg-[#F8F9FA]' },
  cancelled: { label: 'Отменён', color: 'text-[#E53E3E]', bg: 'bg-[#FFF5F5]' },
};

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full ${config.bg} ${config.color} ${
        size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-3 py-1 text-[13px]'
      }`}
    >
      {config.label}
    </span>
  );
}
