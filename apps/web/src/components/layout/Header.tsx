'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Phone, Search, Menu, X, Snowflake, MessageCircle, Send } from 'lucide-react';
import { useCartStore, useCartTotalItems } from '@/store/cartStore';

interface HeaderProps {
  cartItemCount?: number;
}

export function Header({ cartItemCount }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const storeCartItemCount = useCartTotalItems();
  const openCart = useCartStore((state) => state.openCart);
  const itemCount = cartItemCount ?? storeCartItemCount;

  return (
    <>
      <header className="bg-white border-b border-[var(--border-color)] sticky top-0 z-50">
        <div className="max-w-[1240px] mx-auto px-6">
          {/* Desktop Header */}
          <div className="hidden md:flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <Snowflake className="w-8 h-8 text-[var(--primary-brand)]" fill="var(--primary-brand)" />
              <span className="text-[28px] font-bold text-[var(--primary-brand)]">Klimat72</span>
            </Link>

            {/* Navigation */}
            <nav className="flex items-center gap-8 ml-12">
              <Link href="/catalog/split" className="text-[16px] text-[var(--text-primary)] hover:text-[var(--primary-brand)] transition-colors">
                Каталог
              </Link>
              <Link href="/services/installation" className="text-[16px] text-[var(--text-primary)] hover:text-[var(--primary-brand)] transition-colors">
                Монтаж
              </Link>
              <Link href="/turnkey" className="text-[16px] text-[var(--text-primary)] hover:text-[var(--primary-brand)] transition-colors">
                Под ключ
              </Link>
              <Link href="/contacts" className="text-[16px] text-[var(--text-primary)] hover:text-[var(--primary-brand)] transition-colors">
                Сервис
              </Link>
              <Link href="/about" className="text-[16px] text-[var(--text-primary)] hover:text-[var(--primary-brand)] transition-colors">
                О компании
              </Link>
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-4 ml-auto">
              <a href="tel:+73452000000" className="flex items-center gap-2 text-[16px] font-medium text-[var(--text-primary)] hover:text-[var(--primary-brand)] transition-colors">
                <Phone className="w-5 h-5" />
                +7 (3452) 00-00-00
              </a>

              <button className="relative p-2 text-[var(--text-secondary)] hover:text-[var(--primary-brand)] transition-colors">
                <Search className="w-6 h-6" />
              </button>

              <button
                aria-label="Открыть корзину"
                className="relative p-2 text-[var(--text-secondary)] hover:text-[var(--primary-brand)] transition-colors"
                onClick={openCart}
              >
                <ShoppingCart className="w-6 h-6" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--accent-cta)] text-white text-[11px] font-bold rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Header */}
          <div className="flex md:hidden items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <Snowflake className="w-6 h-6 text-[var(--primary-brand)]" fill="var(--primary-brand)" />
              <span className="text-[20px] font-bold text-[var(--primary-brand)]">Klimat72</span>
            </Link>

            <div className="flex items-center gap-3">
              <button
                aria-label="Открыть корзину"
                className="relative p-2 text-[var(--text-secondary)]"
                onClick={openCart}
              >
                <ShoppingCart className="w-6 h-6" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--accent-cta)] text-white text-[11px] font-bold rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 text-[var(--text-secondary)]"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />

          <div className="absolute left-0 top-0 bottom-0 w-[280px] bg-white shadow-xl animate-[slideInLeft_0.3s_ease-out]">
            <div className="flex items-center justify-between p-6 border-b border-[var(--border-color)]">
              <div className="flex items-center gap-2">
                <Snowflake className="w-6 h-6 text-[var(--primary-brand)]" fill="var(--primary-brand)" />
                <span className="text-[20px] font-bold text-[var(--primary-brand)]">Klimat72</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-[var(--text-secondary)]">
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col p-6 gap-4">
              <Link href="/catalog/split" className="text-[18px] font-medium text-[var(--text-primary)] py-2" onClick={() => setMobileMenuOpen(false)}>
                Каталог
              </Link>
              <Link href="/services/installation" className="text-[18px] font-medium text-[var(--text-primary)] py-2" onClick={() => setMobileMenuOpen(false)}>
                Монтаж
              </Link>
              <Link href="/turnkey" className="text-[18px] font-medium text-[var(--text-primary)] py-2" onClick={() => setMobileMenuOpen(false)}>
                Под ключ
              </Link>
              <Link href="/contacts" className="text-[18px] font-medium text-[var(--text-primary)] py-2" onClick={() => setMobileMenuOpen(false)}>
                Сервис
              </Link>
              <Link href="/about" className="text-[18px] font-medium text-[var(--text-primary)] py-2" onClick={() => setMobileMenuOpen(false)}>
                О компании
              </Link>
            </nav>

            <div className="px-6 py-4 border-t border-[var(--border-color)]">
              <a href="tel:+73452000000" className="flex items-center gap-3 text-[18px] font-semibold text-[var(--primary-brand)] mb-6">
                <Phone className="w-5 h-5" />
                +7 (3452) 00-00-00
              </a>

              <div className="space-y-2">
                <p className="text-[12px] text-[var(--text-muted)] mb-2">Написать нам:</p>
                <a href="#" className="flex items-center gap-2 text-[14px] text-[var(--text-primary)] py-2">
                  <Send className="w-4 h-4" />
                  Telegram
                </a>
                <a href="#" className="flex items-center gap-2 text-[14px] text-[var(--text-primary)] py-2">
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
