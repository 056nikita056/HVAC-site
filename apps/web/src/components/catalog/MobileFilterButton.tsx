'use client';

import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { Badge } from '@/components/ui/primitives/Badge';

interface MobileFilterButtonProps {
  activeFiltersCount: number;
  onOpenFilters: () => void;
  onOpenSort: () => void;
}

export function MobileFilterButton({
  activeFiltersCount,
  onOpenFilters,
  onOpenSort,
}: MobileFilterButtonProps) {
  return (
    <div className="md:hidden flex items-center gap-3 p-4 bg-white border-b border-[var(--border-color)] sticky top-16 z-10">
      <button
        onClick={onOpenFilters}
        className="flex-1 flex items-center justify-center gap-2 h-11 px-4 border-2 border-[var(--border-color)] rounded-lg hover:border-[var(--primary-brand)] transition-colors relative"
      >
        <SlidersHorizontal className="w-5 h-5 text-[var(--text-secondary)]" />
        <span className="text-[16px] font-medium text-[var(--text-primary)]">Фильтры</span>
        {activeFiltersCount > 0 && (
          <span className="absolute -top-2 -right-2 w-6 h-6 bg-[var(--accent-cta)] text-white text-[12px] font-bold rounded-full flex items-center justify-center">
            {activeFiltersCount}
          </span>
        )}
      </button>

      <button
        onClick={onOpenSort}
        className="flex-1 flex items-center justify-center gap-2 h-11 px-4 border-2 border-[var(--border-color)] rounded-lg hover:border-[var(--primary-brand)] transition-colors"
      >
        <ArrowUpDown className="w-5 h-5 text-[var(--text-secondary)]" />
        <span className="text-[16px] font-medium text-[var(--text-primary)]">Сортировка</span>
      </button>
    </div>
  );
}
