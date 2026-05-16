'use client';

import { Check } from 'lucide-react';
import { Button } from '@/components/ui/primitives/Button';
import { Badge } from '@/components/ui/primitives/Badge';

interface PackageCardProps {
  title: string;
  label: string;
  price: string;
  features: string[];
  popular?: boolean;
  premium?: boolean;
  onSelect?: () => void;
}

export function PackageCard({
  title,
  label,
  price,
  features,
  popular = false,
  premium = false,
  onSelect,
}: PackageCardProps) {
  return (
    <div
      className={`relative bg-white rounded-xl p-6 border-2 transition-all duration-200 hover:shadow-lg ${
        popular
          ? 'border-[var(--primary-brand)]'
          : premium
          ? 'border-[var(--text-primary)]'
          : 'border-[var(--border-color)]'
      }`}
    >
      {popular && (
        <div className="absolute -top-3 right-6">
          <Badge variant="hit">Популярный</Badge>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-[20px] font-semibold text-[var(--text-primary)] mb-2">
          {title}
        </h3>
        <p className="text-[14px] text-[var(--text-secondary)]">{label}</p>
      </div>

      <div className="mb-6">
        <div className="text-[32px] font-bold text-[var(--text-primary)]">{price}</div>
      </div>

      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" />
            <span className="text-[14px] text-[var(--text-primary)]">{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        variant={popular ? 'primary' : 'secondary'}
        size="md"
        className="w-full"
        onClick={onSelect}
      >
        Выбрать пакет
      </Button>
    </div>
  );
}
