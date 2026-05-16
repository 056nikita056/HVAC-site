import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  return (
    <nav className={`flex items-center gap-2 text-[14px] ${className}`}>
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          {index > 0 && (
            <ChevronRight className="w-4 h-4 text-[var(--text-muted)]" />
          )}
          {index === items.length - 1 ? (
            <span className="text-[var(--text-primary)] font-medium">
              {item.label}
            </span>
          ) : (
            <Link
              href={item.href || '#'}
              className="text-[var(--text-muted)] hover:text-[var(--primary-brand)] transition-colors duration-200"
            >
              {item.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
}
