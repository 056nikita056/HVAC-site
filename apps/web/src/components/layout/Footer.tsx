import Link from 'next/link';
import { Phone, MapPin, Clock, Snowflake } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[var(--text-primary)] text-white">
      <div className="max-w-[1240px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Column 1: Company Info */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Snowflake className="w-7 h-7 text-[var(--primary-brand)]" fill="var(--primary-brand)" />
              <span className="text-[24px] font-bold text-[var(--primary-brand)]">Klimat72</span>
            </Link>
            <p className="text-[14px] text-gray-400 mb-4">
              Кондиционер для Тюмени под ключ
            </p>

            <div className="space-y-3 text-[14px]">
              <a href="tel:+73452000000" className="flex items-center gap-2 text-white hover:text-[var(--primary-brand)] transition-colors">
                <Phone className="w-4 h-4" />
                +7 (3452) 00-00-00
              </a>
              <div className="flex items-start gap-2 text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                г. Тюмень, ул. Мельникайте, 123
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Clock className="w-4 h-4" />
                Пн–Вс 9:00–21:00
              </div>
            </div>
          </div>

          {/* Column 2: Catalog */}
          <div>
            <h4 className="font-semibold mb-4">Каталог</h4>
            <ul className="space-y-2 text-[14px] text-gray-400">
              <li>
                <Link href="/catalog/split" className="hover:text-white transition-colors">Сплит-системы</Link>
              </li>
              <li>
                <Link href="/catalog/multi-split" className="hover:text-white transition-colors">Мульти-сплит</Link>
              </li>
              <li>
                <Link href="/catalog/inverter" className="hover:text-white transition-colors">Инверторные</Link>
              </li>
              <li>
                <Link href="/catalog/heating" className="hover:text-white transition-colors">С обогревом</Link>
              </li>
              <li>
                <Link href="/catalog/cassette" className="hover:text-white transition-colors">Кассетные</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="font-semibold mb-4">Услуги</h4>
            <ul className="space-y-2 text-[14px] text-gray-400">
              <li>
                <Link href="/installation" className="hover:text-white transition-colors">Монтаж</Link>
              </li>
              <li>
                <Link href="/service" className="hover:text-white transition-colors">Сервис</Link>
              </li>
              <li>
                <Link href="/turnkey" className="hover:text-white transition-colors">Под ключ</Link>
              </li>
              <li>
                <Link href="/installment" className="hover:text-white transition-colors">Рассрочка</Link>
              </li>
              <li>
                <Link href="/warranty" className="hover:text-white transition-colors">Гарантия</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div>
            <h4 className="font-semibold mb-4">Компания</h4>
            <ul className="space-y-2 text-[14px] text-gray-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">О нас</Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">FAQ</Link>
              </li>
              <li>
                <Link href="/contacts" className="hover:text-white transition-colors">Контакты</Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">Политика конфиденциальности</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">Оферта</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center gap-4 text-[14px] text-gray-400">
          <div>© 2026 Klimat72. Все права защищены.</div>
          <div className="flex gap-4">
            <span>Реклама</span>
            <span>Яндекс.Метрика</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
