'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, Search, ShoppingCart } from 'lucide-react';
import { HamburgerMenu } from '@/components/layout/HamburgerMenu';

interface MobileHeaderProps {
  cartItemCount?: number;
}

export function MobileHeader({ cartItemCount = 0 }: MobileHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 bg-white border-b border-[var(--border-color)] md:hidden">
        <div className="flex items-center justify-between h-[56px] px-4">
          {/* Menu Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[var(--bg-base)] transition-colors"
          >
            <Menu className="w-6 h-6 text-[var(--text-primary)]" />
          </button>

          {/* Logo */}
          <Link href="/" className="flex-1 flex justify-center">
            <span className="text-[18px] font-bold text-[var(--primary-brand)]">
              KLIMAT72
            </span>
          </Link>

          {/* Right Actions */}
          <div className="flex items-center gap-1">
            {/* Search */}
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[var(--bg-base)] transition-colors">
              <Search className="w-5 h-5 text-[var(--text-primary)]" />
            </button>

            {/* Cart */}
            <Link href="/cart"
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[var(--bg-base)] transition-colors relative"
            >
              <ShoppingCart className="w-5 h-5 text-[var(--text-primary)]" />
              {cartItemCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[var(--accent-cta)] text-white text-[10px] font-semibold rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Hamburger Menu */}
      <HamburgerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
