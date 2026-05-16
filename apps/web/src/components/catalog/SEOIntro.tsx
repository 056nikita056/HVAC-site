'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface SEOIntroProps {
  text: string;
}

export function SEOIntro({ text }: SEOIntroProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="mb-6 p-4 bg-[var(--bg-base)] rounded-lg">
      <p className={`text-[14px] text-[var(--text-secondary)] ${isExpanded ? '' : 'line-clamp-2'}`}>
        {text}
      </p>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-2 text-[14px] text-[var(--primary-brand)] hover:underline flex items-center gap-1"
      >
        {isExpanded ? (
          <>
            Скрыть
            <ChevronUp className="w-4 h-4" />
          </>
        ) : (
          <>
            Показать больше
            <ChevronDown className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  );
}
