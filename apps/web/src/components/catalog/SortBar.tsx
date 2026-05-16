'use client';

import { Grid3x3, List } from 'lucide-react';
import { Select } from '@/components/ui/primitives/Select';

interface SortBarProps {
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
}

export function SortBar({ viewMode, onViewModeChange }: SortBarProps) {
  return (
    <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--border-color)]">
      <div className="flex items-center gap-3">
        <span className="text-[14px] text-[var(--text-secondary)]">Сортировка:</span>
        <Select
          options={[
            { value: 'popular', label: 'Популярные' },
            { value: 'price_asc', label: 'Цена ↑' },
            { value: 'price_desc', label: 'Цена ↓' },
            { value: 'new', label: 'Новинки' },
            { value: 'area', label: 'По площади' },
            { value: 'quiet', label: 'По тихости' },
          ]}
          className="min-w-[180px]"
        />
      </div>

      <div className="hidden md:flex items-center gap-2">
        <button
          onClick={() => onViewModeChange('grid')}
          className={`p-2 rounded-lg transition-colors ${
            viewMode === 'grid'
              ? 'bg-[var(--primary-brand)] text-white'
              : 'text-[var(--text-muted)] hover:bg-[var(--primary-light)]'
          }`}
        >
          <Grid3x3 className="w-5 h-5" />
        </button>
        <button
          onClick={() => onViewModeChange('list')}
          className={`p-2 rounded-lg transition-colors ${
            viewMode === 'list'
              ? 'bg-[var(--primary-brand)] text-white'
              : 'text-[var(--text-muted)] hover:bg-[var(--primary-light)]'
          }`}
        >
          <List className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
