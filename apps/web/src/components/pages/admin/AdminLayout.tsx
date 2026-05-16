'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingBag,
  FileText,
  Calendar,
  Users as UsersIcon,
  Package,
  Tag,
  Bookmark,
  FileCode,
  HelpCircle,
  Target,
  Image,
  User,
  ClipboardList,
  Search,
  Bell,
  LogOut,
  ChevronRight
} from 'lucide-react';

const navigationGroups = [
  {
    label: 'ПРОДАЖИ',
    items: [
      { icon: LayoutDashboard, label: 'Дашборд', href: '/admin', exact: true },
      { icon: ShoppingBag, label: 'Заказы', href: '/admin/orders', badge: 12 },
      { icon: FileText, label: 'Заявки', href: '/admin/requests', badge: 5 },
    ],
  },
  {
    label: 'РАСПИСАНИЕ',
    items: [
      { icon: Calendar, label: 'Слоты монтажа', href: '/admin/schedule' },
      { icon: UsersIcon, label: 'Бригады', href: '/admin/teams' },
    ],
  },
  {
    label: 'КАТАЛОГ',
    role: 'content',
    items: [
      { icon: Package, label: 'Товары', href: '/admin/products' },
      { icon: Tag, label: 'Категории', href: '/admin/categories' },
      { icon: Bookmark, label: 'Бренды', href: '/admin/brands' },
    ],
  },
  {
    label: 'КОНТЕНТ',
    role: 'content',
    items: [
      { icon: FileCode, label: 'Страницы', href: '/admin/pages' },
      { icon: HelpCircle, label: 'FAQ', href: '/admin/faq' },
      { icon: Target, label: 'Акции', href: '/admin/promotions' },
      { icon: Image, label: 'Баннеры', href: '/admin/banners' },
    ],
  },
  {
    label: 'СИСТЕМА',
    role: 'admin',
    items: [
      { icon: User, label: 'Пользователи', href: '/admin/users' },
      { icon: ClipboardList, label: 'Журнал действий', href: '/admin/logs' },
    ],
  },
];

interface AdminLayoutProps {
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState('');

  const isActive = (href: string, exact?: boolean) => {
    if (exact) {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <div className="flex h-screen bg-[#F4F5F7]">
      {/* Left Sidebar */}
      <aside className="w-[240px] bg-[#0F1923] text-white flex flex-col">
        {/* Logo */}
        <div className="h-[60px] flex items-center px-6 border-b border-white/10">
          <h1 className="text-[18px] font-bold">Klimat72 Admin</h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          {navigationGroups.map((group, index) => (
            <div key={index} className="mb-6">
              <div className="px-6 mb-2">
                <span className="text-[11px] font-semibold text-white/40 tracking-wider">
                  {group.label}
                </span>
              </div>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href, item.exact);

                  return (
                    <Link
                      key={item.href} href={item.href}
                      className={`flex items-center justify-between h-[40px] px-6 transition-colors ${
                        active
                          ? 'bg-[var(--primary-brand)] text-white'
                          : 'text-white/70 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5" />
                        <span className="text-[14px] font-medium">{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className="px-2 py-0.5 bg-[var(--accent-cta)] text-white text-[11px] font-semibold rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* User Section */}
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-[var(--primary-brand)] flex items-center justify-center text-white font-semibold">
              АК
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-medium text-white truncate">
                Менеджер Анна К.
              </div>
              <div className="text-[11px] text-white/50">anna.k@klimat72.ru</div>
            </div>
          </div>
          <button className="flex items-center gap-2 w-full px-3 py-2 text-[13px] text-white/70 hover:bg-white/5 rounded-lg transition-colors">
            <LogOut className="w-4 h-4" />
            Выйти
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-[60px] bg-white border-b border-[var(--border-color)] flex items-center justify-between px-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[14px]">
            <Link href="/admin" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
              Главная
            </Link>
            {pathname !== '/admin' && (
              <>
                <ChevronRight className="w-4 h-4 text-[var(--text-muted)]" />
                <span className="text-[var(--text-primary)] font-medium">
                  {pathname.split('/').pop()}
                </span>
              </>
            )}
          </div>

          {/* Search */}
          <div className="flex-1 max-w-[400px] mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
              <input
                type="text"
                placeholder="Поиск по заказам, товарам..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-[36px] pl-10 pr-4 bg-[var(--bg-base)] border border-[var(--border-color)] rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-[var(--primary-brand)] focus:border-transparent"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <button className="relative w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[var(--bg-base)] transition-colors">
              <Bell className="w-5 h-5 text-[var(--text-secondary)]" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--accent-cta)] rounded-full" />
            </button>

            {/* User Avatar */}
            <div className="w-9 h-9 rounded-full bg-[var(--primary-brand)] flex items-center justify-center text-white font-semibold text-[14px]">
              АК
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
