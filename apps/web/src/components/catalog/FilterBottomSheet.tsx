'use client';

import { X } from 'lucide-react';
import { Button } from '@/components/ui/primitives/Button';
import { Checkbox } from '@/components/ui/primitives/Checkbox';
import { Slider } from '@/components/ui/primitives/Slider';

interface FilterBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  activeFiltersCount?: number;
  onApply?: () => void;
  onReset?: () => void;
}

export function FilterBottomSheet({
  isOpen,
  onClose,
  activeFiltersCount = 0,
  onApply,
  onReset,
}: FilterBottomSheetProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-60 z-40"
        onClick={onClose}
      />

      {/* Bottom Sheet */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-2xl max-h-[90vh] flex flex-col"
        style={{
          animation: 'slideInUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
      >
        {/* Handle Bar */}
        <div className="flex justify-center pt-2 pb-1">
          <div className="w-10 h-1 bg-[var(--border-color)] rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-color)]">
          <h2 className="text-[18px] font-semibold text-[var(--text-primary)]">
            Фильтры
          </h2>
          {activeFiltersCount > 0 && (
            <button
              onClick={onReset}
              className="text-[14px] text-[var(--primary-brand)] font-medium"
            >
              Сбросить ({activeFiltersCount})
            </button>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {/* Price Range */}
          <div className="mb-6">
            <h3 className="text-[16px] font-semibold text-[var(--text-primary)] mb-3">
              Цена
            </h3>
            <Slider min={0} max={150000} defaultValue={[0, 150000]} />
            <div className="flex items-center justify-between mt-2 text-[14px] text-[var(--text-secondary)]">
              <span>от 0 ₽</span>
              <span>до 150 000 ₽</span>
            </div>
          </div>

          {/* Brand */}
          <div className="mb-6">
            <h3 className="text-[16px] font-semibold text-[var(--text-primary)] mb-3">
              Бренд
            </h3>
            <div className="space-y-3">
              {['Mitsubishi Electric', 'Daikin', 'Hisense', 'Gree', 'Haier'].map((brand) => (
                <div key={brand} className="h-[56px] flex items-center">
                  <Checkbox label={brand} />
                </div>
              ))}
            </div>
          </div>

          {/* Area */}
          <div className="mb-6">
            <h3 className="text-[16px] font-semibold text-[var(--text-primary)] mb-3">
              Площадь помещения
            </h3>
            <div className="space-y-3">
              {['до 25 м²', '25–35 м²', '35–50 м²', '50–70 м²', '70+ м²'].map((area) => (
                <div key={area} className="h-[56px] flex items-center">
                  <Checkbox label={area} />
                </div>
              ))}
            </div>
          </div>

          {/* Type */}
          <div className="mb-6">
            <h3 className="text-[16px] font-semibold text-[var(--text-primary)] mb-3">
              Тип
            </h3>
            <div className="space-y-3">
              {['Инверторный', 'On/Off'].map((type) => (
                <div key={type} className="h-[56px] flex items-center">
                  <Checkbox label={type} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="border-t border-[var(--border-color)] p-4 bg-white">
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={() => {
              onApply?.();
              onClose();
            }}
          >
            Применить (24 модели)
          </Button>
        </div>
      </div>
    </>
  );
}
