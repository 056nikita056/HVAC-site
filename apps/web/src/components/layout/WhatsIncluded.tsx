import { Check, X } from 'lucide-react';

interface IncludedItem {
  text: string;
}

interface ExtraItem {
  text: string;
  price?: string;
}

interface WhatsIncludedProps {
  includedItems: IncludedItem[];
  extraItems: ExtraItem[];
  basePrice?: string;
}

export function WhatsIncluded({ includedItems, extraItems, basePrice }: WhatsIncludedProps) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Included */}
      <div className="bg-white rounded-xl p-6 border border-[var(--border-color)] shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-full bg-[var(--success-light)] flex items-center justify-center">
            <Check className="w-5 h-5 text-[var(--success)]" />
          </div>
          <h3 className="text-[18px] font-semibold text-[var(--text-primary)]">
            Входит в стандартный монтаж{basePrice && ` (${basePrice})`}
          </h3>
        </div>

        <ul className="space-y-3">
          {includedItems.map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" />
              <span className="text-[15px] text-[var(--text-primary)]">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Extra */}
      <div className="bg-white rounded-xl p-6 border border-[var(--border-color)] shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-full bg-[var(--warning-light)] flex items-center justify-center">
            <X className="w-5 h-5 text-[var(--warning)]" />
          </div>
          <h3 className="text-[18px] font-semibold text-[var(--text-primary)]">
            Оплачивается отдельно
          </h3>
        </div>

        <ul className="space-y-3">
          {extraItems.map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              <X className="w-5 h-5 text-[var(--warning)] flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <span className="text-[15px] text-[var(--text-primary)]">{item.text}</span>
                {item.price && (
                  <span className="ml-2 text-[14px] font-semibold text-[var(--text-primary)]">
                    {item.price}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
