'use client';

import { Check, Minus } from 'lucide-react';
import { Button } from '@/components/ui/primitives/Button';
import { Badge } from '@/components/ui/primitives/Badge';

interface PackageFeature {
  text: string;
  included: boolean;
  note?: string;
}

interface PackageCardDetailedProps {
  title: string;
  label: string;
  price: string;
  features: PackageFeature[];
  popular?: boolean;
  premium?: boolean;
  ctaText: string;
  ctaVariant?: 'primary' | 'secondary';
  brandLogos?: string[];
  onSelect?: () => void;
}

export function PackageCardDetailed({
  title,
  label,
  price,
  features,
  popular = false,
  premium = false,
  ctaText,
  ctaVariant = 'secondary',
  brandLogos,
  onSelect,
}: PackageCardDetailedProps) {
  return (
    <div
      className={`relative bg-white rounded-xl p-6 border-2 transition-all ${
        popular
          ? 'border-[var(--primary-brand)] shadow-[var(--shadow-hover)]'
          : premium
          ? 'border-[var(--text-primary)]'
          : 'border-[var(--border-color)]'
      }`}
    >
      {/* Popular Badge */}
      {popular && (
        <div className="absolute -top-4 left-1/2 z-10 -translate-x-1/2">
          <Badge variant="hit">⭐ Популярный выбор</Badge>
        </div>
      )}

      {/* Header */}
      {popular && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-[var(--primary-brand)] rounded-t-xl" />
      )}

      <div className="text-center mb-6 pt-2">
        <h3 className="text-[18px] font-bold text-[var(--text-primary)] mb-2">
          {title}
        </h3>
        <p className="text-[14px] text-[var(--text-secondary)] mb-4">{label}</p>

        {brandLogos && (
          <div className="flex items-center justify-center gap-3 mb-4">
            {brandLogos.map((logo, index) => (
              <span key={index} className="text-[12px] font-semibold text-[var(--text-muted)]">
                {logo}
              </span>
            ))}
          </div>
        )}

        <div className="text-[32px] font-bold text-[var(--text-primary)]">
          {price}
        </div>
      </div>

      {/* Features */}
      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            {feature.included ? (
              <Check className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" />
            ) : (
              <Minus className="w-5 h-5 text-[var(--text-muted)] flex-shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <span className={`text-[15px] ${feature.included ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'}`}>
                {feature.text}
              </span>
              {feature.note && (
                <span className="text-[13px] text-[var(--text-secondary)]"> {feature.note}</span>
              )}
            </div>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Button
        variant={ctaVariant}
        size="lg"
        className="w-full"
        onClick={onSelect}
      >
        {ctaText}
      </Button>
    </div>
  );
}
