'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Grid3x3, Target, ShoppingCart, Menu } from 'lucide-react';
import { QuizModal } from '@/components/quiz/QuizModal';

interface BottomNavBarProps {
  cartItemCount?: number;
}

export function BottomNavBar({ cartItemCount = 0 }: BottomNavBarProps) {
  const pathname = usePathname();
  const [quizOpen, setQuizOpen] = useState(false);

  const navItems = [
    { icon: Home, label: 'Главная', href: '/' },
    { icon: Grid3x3, label: 'Каталог', href: '/catalog/split' },
    { icon: Target, label: 'Квиз', href: 'quiz-modal' },
    { icon: ShoppingCart, label: 'Корзина', href: '/cart', badge: cartItemCount },
    { icon: Menu, label: 'Ещё', href: '/contacts' },
  ];

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-[var(--border-color)] md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="flex items-center justify-around h-[60px]">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            if (item.href === 'quiz-modal') {
              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => setQuizOpen(true)}
                  className="flex flex-col items-center justify-center flex-1 h-full relative"
                >
                  <div className="relative">
                    <Icon className="w-6 h-6 text-[var(--text-muted)]" />
                  </div>
                  <span className="text-[11px] mt-1 text-[var(--text-muted)]">
                    {item.label}
                  </span>
                </button>
              );
            }

            return (
              <Link
                key={item.href} href={item.href}
                className="flex flex-col items-center justify-center flex-1 h-full relative"
              >
                <div className="relative">
                  <Icon
                    className={`w-6 h-6 ${
                      isActive ? 'text-[var(--primary-brand)]' : 'text-[var(--text-muted)]'
                    }`}
                  />
                  {item.badge && item.badge > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-[var(--accent-cta)] text-white text-[10px] font-semibold rounded-full flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[11px] mt-1 ${
                    isActive
                      ? 'text-[var(--primary-brand)] font-medium'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
      <QuizModal isOpen={quizOpen} onClose={() => setQuizOpen(false)} />
    </>
  );
}
