'use client';

import { X, ChevronRight, Phone, MessageCircle } from 'lucide-react';
import Link from 'next/link';

interface HamburgerMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HamburgerMenu({ isOpen, onClose }: HamburgerMenuProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-60 z-40 md:hidden"
        onClick={onClose}
      />

      {/* Menu Panel */}
      <div
        className={`fixed top-0 left-0 bottom-0 w-[85%] max-w-[320px] bg-white z-50 transform transition-transform duration-300 ease-out md:hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ animation: isOpen ? 'slideInLeft 0.3s ease-out' : 'none' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)]">
          <span className="text-[18px] font-semibold text-[var(--text-primary)]">
            Добрый день!
          </span>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full hover:bg-[var(--bg-base)] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto h-[calc(100%-200px)]">
          {/* Navigation Items */}
          <nav className="py-2">
            {[
              { icon: '📋', label: 'Каталог', href: '/catalog/split' },
              { icon: '🔧', label: 'Монтаж', href: '/services/installation' },
              { icon: '📦', label: 'Под ключ', href: '/turnkey' },
              { icon: '🛠️', label: 'Сервис', href: '/services/installation' },
              { icon: 'ℹ️', label: 'О компании', href: '/' },
            ].map((item, index) => (
              <Link
                key={index} href={item.href}
                onClick={onClose}
                className="flex items-center justify-between px-4 h-[56px] hover:bg-[var(--bg-base)] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[20px]">{item.icon}</span>
                  <span className="text-[16px] text-[var(--text-primary)]">{item.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-[var(--text-muted)]" />
              </Link>
            ))}
          </nav>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-[var(--border-color)] bg-white">
          {/* Phone */}
          <a
            href="tel:+73452000000"
            className="flex items-center gap-3 px-4 py-4 hover:bg-[var(--bg-base)] transition-colors"
          >
            <Phone className="w-5 h-5 text-[var(--primary-brand)]" />
            <span className="text-[16px] font-semibold text-[var(--text-primary)]">
              +7 (3452) 00-00-00
            </span>
          </a>

          {/* Messengers */}
          <div className="flex items-center gap-3 px-4 pb-4">
            <a
              href="https://t.me/klimat72"
              className="w-12 h-12 rounded-full bg-[#2AABEE] flex items-center justify-center text-white hover:opacity-90 transition-opacity"
            >
              TG
            </a>
            <a
              href="https://wa.me/73452000000"
              className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center text-white hover:opacity-90 transition-opacity"
            >
              WA
            </a>
            <a
              href="https://vk.com/klimat72"
              className="w-12 h-12 rounded-full bg-[#0077FF] flex items-center justify-center text-white hover:opacity-90 transition-opacity"
            >
              VK
            </a>
          </div>

          {/* Mode Toggle */}
          <div className="px-4 pb-4 pt-2 border-t border-[var(--border-color)]">
            <div className="flex items-center justify-between text-[14px]">
              <button className="flex items-center gap-2 text-[var(--primary-brand)] font-medium">
                <span className="w-2 h-2 rounded-full bg-[var(--primary-brand)]" />
                Для физлиц
              </button>
              <button className="flex items-center gap-2 text-[var(--text-muted)]">
                <span className="w-2 h-2 rounded-full border-2 border-[var(--border-color)]" />
                Для бизнеса
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
