import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KPICardProps {
  icon: React.ReactNode;
  iconBg: string;
  value: number;
  label: string;
  trend?: {
    value: number;
    direction: 'up' | 'down' | 'neutral';
    label: string;
  };
}

export function KPICard({ icon, iconBg, value, label, trend }: KPICardProps) {
  const trendConfig = {
    up: { icon: TrendingUp, color: 'text-[var(--success)]' },
    down: { icon: TrendingDown, color: 'text-[var(--error)]' },
    neutral: { icon: Minus, color: 'text-[var(--text-muted)]' },
  };

  const TrendIcon = trend ? trendConfig[trend.direction].icon : null;

  return (
    <div className="bg-white rounded-xl p-6 border border-[var(--border-color)] shadow-sm">
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-12 h-12 rounded-lg ${iconBg} flex items-center justify-center text-white`}
        >
          {icon}
        </div>
        {trend && TrendIcon && (
          <div className={`flex items-center gap-1 ${trendConfig[trend.direction].color}`}>
            <TrendIcon className="w-4 h-4" />
            <span className="text-[14px] font-semibold">
              {trend.direction === 'up' ? '+' : trend.direction === 'down' ? '-' : ''}
              {trend.value}
            </span>
          </div>
        )}
      </div>

      <div className="text-[32px] font-bold text-[var(--text-primary)] mb-1">
        {value}
      </div>

      <div className="text-[14px] text-[var(--text-secondary)]">
        {label}
      </div>

      {trend && (
        <div className="text-[12px] text-[var(--text-muted)] mt-2">
          {trend.label}
        </div>
      )}
    </div>
  );
}
