'use client';

import { SearchX } from 'lucide-react';
import { Button } from '@/components/ui/primitives/Button';

interface CatalogEmptyStateProps {
  onResetFilters: () => void;
  onOpenQuiz: () => void;
}

export function CatalogEmptyState({ onResetFilters, onOpenQuiz }: CatalogEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-32 h-32 mb-6 text-[var(--text-muted)]">
        <SearchX className="w-full h-full" strokeWidth={1} />
      </div>

      <h3 className="text-[24px] font-bold text-[var(--text-primary)] mb-3">
        По вашим фильтрам ничего не найдено
      </h3>

      <p className="text-[16px] text-[var(--text-secondary)] mb-8 max-w-md">
        Попробуйте изменить параметры или
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button variant="primary" size="lg" onClick={onResetFilters}>
          Сбросить фильтры
        </Button>
        <Button variant="secondary" size="lg" onClick={onOpenQuiz}>
          Пройти квиз
        </Button>
      </div>
    </div>
  );
}
