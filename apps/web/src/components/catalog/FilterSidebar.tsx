'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Checkbox } from '@/components/ui/primitives/Checkbox';
import { Radio } from '@/components/ui/primitives/Radio';
import { Slider } from '@/components/ui/primitives/Slider';
import { Input } from '@/components/ui/primitives/Input';
import { Button } from '@/components/ui/primitives/Button';

interface FilterGroup {
  id: string;
  title: string;
  defaultOpen?: boolean;
}

interface FilterSidebarProps {
  resultsCount: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

export function FilterSidebar({ resultsCount, hasActiveFilters, onResetFilters }: FilterSidebarProps) {
  const [openGroups, setOpenGroups] = useState<string[]>([
    'brand',
    'price',
    'area',
    'type',
    'features',
    'noise',
    'availability',
    'installment',
  ]);

  const toggleGroup = (groupId: string) => {
    setOpenGroups((prev) =>
      prev.includes(groupId)
        ? prev.filter((id) => id !== groupId)
        : [...prev, groupId]
    );
  };

  const isOpen = (groupId: string) => openGroups.includes(groupId);

  const FilterGroupHeader = ({ id, title }: { id: string; title: string }) => (
    <button
      onClick={() => toggleGroup(id)}
      className="flex items-center justify-between w-full py-3 text-left"
    >
      <h4 className="text-[16px] font-semibold text-[var(--text-primary)]">{title}</h4>
      {isOpen(id) ? (
        <ChevronUp className="w-5 h-5 text-[var(--text-muted)]" />
      ) : (
        <ChevronDown className="w-5 h-5 text-[var(--text-muted)]" />
      )}
    </button>
  );

  return (
    <div className="w-full md:w-[280px] bg-white rounded-xl p-6 border border-[var(--border-color)] h-fit md:sticky md:top-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-[var(--border-color)]">
        <h3 className="text-[20px] font-bold text-[var(--text-primary)]">Фильтры</h3>
        {hasActiveFilters && (
          <button
            onClick={onResetFilters}
            className="text-[14px] text-[var(--primary-brand)] hover:underline"
          >
            Сбросить всё
          </button>
        )}
      </div>

      {/* Results Counter */}
      <div className="mb-6 px-4 py-3 bg-[var(--primary-light)] rounded-lg">
        <p className="text-[14px] font-medium text-[var(--primary-brand)]">
          Найдено {resultsCount} {resultsCount === 1 ? 'модель' : resultsCount < 5 ? 'модели' : 'моделей'}
        </p>
      </div>

      {/* Filter Groups */}
      <div className="space-y-1 divide-y divide-[var(--border-color)]">
        {/* Бренд */}
        <div>
          <FilterGroupHeader id="brand" title="Бренд" />
          {isOpen('brand') && (
            <div className="space-y-2 pb-4">
              <Checkbox label="Mitsubishi Electric (14)" />
              <Checkbox label="Daikin (8)" />
              <Checkbox label="Hisense (12)" defaultChecked />
              <Checkbox label="Energolux (9)" />
              <Checkbox label="Ballu (7)" />
              <Checkbox label="Royal Clima (5)" />
            </div>
          )}
        </div>

        {/* Цена с монтажом */}
        <div>
          <FilterGroupHeader id="price" title="Цена с монтажом" />
          {isOpen('price') && (
            <div className="pb-4">
              <Slider
                min={25000}
                max={180000}
                step={1000}
                defaultValue={[35000, 90000]}
              />
              <div className="grid grid-cols-2 gap-3 mt-4">
                <Input placeholder="от" defaultValue="35 000" />
                <Input placeholder="до" defaultValue="90 000" />
              </div>
            </div>
          )}
        </div>

        {/* Площадь помещения */}
        <div>
          <FilterGroupHeader id="area" title="Площадь помещения" />
          {isOpen('area') && (
            <div className="space-y-2 pb-4">
              <Checkbox label="до 20 м²" />
              <Checkbox label="20–35 м²" defaultChecked />
              <Checkbox label="35–55 м²" />
              <Checkbox label="55–80 м²" />
              <Checkbox label="80+ м²" />
            </div>
          )}
        </div>

        {/* Тип кондиционера */}
        <div>
          <FilterGroupHeader id="type" title="Тип кондиционера" />
          {isOpen('type') && (
            <div className="space-y-2 pb-4">
              <Checkbox label="Настенный (сплит)" />
              <Checkbox label="Кассетный" />
              <Checkbox label="Канальный" />
            </div>
          )}
        </div>

        {/* Особенности */}
        <div>
          <FilterGroupHeader id="features" title="Особенности" />
          {isOpen('features') && (
            <div className="space-y-2 pb-4">
              <Checkbox label="Инвертор" />
              <Checkbox label="Wi-Fi управление" />
              <Checkbox label="Работа зимой (до -15°C)" />
              <Checkbox label="Работа зимой (до -25°C)" />
            </div>
          )}
        </div>

        {/* Уровень шума */}
        <div>
          <FilterGroupHeader id="noise" title="Уровень шума" />
          {isOpen('noise') && (
            <div className="space-y-2 pb-4">
              <Checkbox label="Очень тихий (до 25 дБ)" />
              <Checkbox label="Тихий (до 30 дБ)" />
              <Checkbox label="Стандартный (до 35 дБ)" />
            </div>
          )}
        </div>

        {/* Наличие */}
        <div>
          <FilterGroupHeader id="availability" title="Наличие" />
          {isOpen('availability') && (
            <div className="space-y-2 pb-4">
              <Radio name="availability" label="В наличии" defaultChecked />
              <Radio name="availability" label="Все" />
            </div>
          )}
        </div>

        {/* Рассрочка 0% */}
        <div>
          <FilterGroupHeader id="installment" title="Рассрочка 0%" />
          {isOpen('installment') && (
            <div className="pb-4">
              <Checkbox label="Доступна" />
            </div>
          )}
        </div>
      </div>

      {/* Apply Button (Mobile) */}
      <div className="mt-6 md:hidden">
        <Button variant="primary" size="lg" className="w-full">
          Показать {resultsCount} моделей
        </Button>
      </div>
    </div>
  );
}
