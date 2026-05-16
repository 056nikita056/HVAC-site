import Image from 'next/image';
import { ArrowRight, CheckCircle, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/primitives/Button';
import { Badge } from '@/components/ui/primitives/Badge';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#EEF4FF] to-white">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, var(--primary-brand) 1px, transparent 0)',
        backgroundSize: '32px 32px'
      }} />

      <div className="relative max-w-[1240px] mx-auto px-6 py-16 md:py-20">
        <div className="grid md:grid-cols-[60%_40%] gap-12 items-center">
          {/* Left Column */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-full mb-6 shadow-sm">
              <MapPin className="w-4 h-4 text-[var(--primary-brand)]" />
              <span className="text-[14px] font-medium text-[var(--text-primary)]">Тюмень и область</span>
            </div>

            <h1 className="text-[40px] md:text-[48px] font-bold text-[var(--text-primary)] mb-4 leading-tight">
              Кондиционер для Тюмени под ключ
            </h1>

            <p className="text-[18px] md:text-[20px] text-[var(--text-secondary)] mb-8 leading-relaxed">
              Цена с монтажом сразу. Онлайн-запись на установку. Работает до -25°C.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <Button variant="primary" size="lg" className="sm:w-auto w-full">
                Подобрать за 60 секунд
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="secondary" size="lg" className="sm:w-auto w-full">
                Перейти в каталог
              </Button>
            </div>

            {/* Availability */}
            <div className="flex items-start gap-2 mb-6 p-3 bg-[var(--success-light)] rounded-lg">
              <div className="w-2 h-2 bg-[var(--success)] rounded-full mt-2 flex-shrink-0" />
              <p className="text-[14px] md:text-[16px] text-[var(--text-primary)]">
                <span className="font-semibold">Свободные слоты монтажа:</span> сегодня 14:00, завтра 10:00
              </p>
            </div>

            {/* Trust Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[var(--primary-brand)] flex-shrink-0" />
                <span className="text-[13px] md:text-[14px] text-[var(--text-secondary)]">Гарантия 2 года</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[var(--primary-brand)] flex-shrink-0" />
                <span className="text-[13px] md:text-[14px] text-[var(--text-secondary)]">Бесплатная доставка</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[var(--primary-brand)] flex-shrink-0" />
                <span className="text-[13px] md:text-[14px] text-[var(--text-secondary)]">Рассрочка 0%</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[var(--primary-brand)] flex-shrink-0" />
                <span className="text-[13px] md:text-[14px] text-[var(--text-secondary)]">Сертифицированный монтаж</span>
              </div>
            </div>
          </div>

          {/* Right Column - Product Image */}
          <div className="relative">
            <div className="relative aspect-square md:aspect-[4/5] bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden">
              <Image
                src="/images/hero-hvac-interior.jpg"
                alt="Настенный кондиционер в современном интерьере"
                className="w-full h-full object-cover"
                fill
                priority
                sizes="(min-width: 768px) 40vw, 100vw"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow-lg">
              <Badge variant="hit" className="mb-2">Хит сезона</Badge>
              <h4 className="font-semibold text-[var(--text-primary)] mb-1">
                Mitsubishi Electric MSZ-LN25VG
              </h4>
              <p className="text-[20px] font-bold text-[var(--primary-brand)] mb-1">
                с монтажом 78 500 ₽
              </p>
              <div className="flex items-center gap-1 text-[14px] text-[var(--text-secondary)]">
                <span className="text-[var(--warning)]">⭐</span>
                <span className="font-medium">4.9</span>
                <span>(124 отзыва)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
