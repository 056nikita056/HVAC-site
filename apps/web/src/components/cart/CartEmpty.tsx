'use client';

import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/primitives/Button';

interface CartEmptyProps {
  onGoToCatalog: () => void;
  onTakeQuiz: () => void;
}

export function CartEmpty({ onGoToCatalog, onTakeQuiz }: CartEmptyProps) {
  return (
    <div className="bg-white rounded-xl p-16 text-center border border-[var(--border-color)]">
      <div className="w-32 h-32 mx-auto mb-6 text-[var(--text-muted)]">
        <ShoppingCart className="w-full h-full" strokeWidth={1} />
      </div>

      <h2 className="text-[28px] font-bold text-[var(--text-primary)] mb-3">
        Корзина пуста
      </h2>

      <p className="text-[16px] text-[var(--text-secondary)] mb-8 max-w-md mx-auto">
        Добавьте товары из каталога или пройдите квиз
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button variant="primary" size="lg" onClick={onGoToCatalog}>
          В каталог
        </Button>
        <Button variant="secondary" size="lg" onClick={onTakeQuiz}>
          Пройти квиз
        </Button>
      </div>
    </div>
  );
}
