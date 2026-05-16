'use client';

import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

export function Accordion({ items, className = '' }: AccordionProps) {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setOpenItems((prev) =>
      prev.includes(id)
        ? prev.filter((itemId) => itemId !== id)
        : [...prev, id]
    );
  };

  return (
    <div className={`divide-y divide-[var(--border-color)] ${className}`}>
      {items.map((item) => {
        const isOpen = openItems.includes(item.id);

        return (
          <div key={item.id} className="py-4">
            <button
              onClick={() => toggleItem(item.id)}
              className="flex items-center justify-between w-full text-left group"
            >
              <span className="text-[16px] font-semibold text-[var(--text-primary)] pr-4">
                {item.question}
              </span>
              <ChevronRight
                className={`w-5 h-5 text-[var(--text-muted)] transition-transform duration-200 flex-shrink-0 ${
                  isOpen ? 'rotate-90' : ''
                }`}
              />
            </button>

            {isOpen && (
              <div className="mt-4 text-[14px] text-[var(--text-secondary)] leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
