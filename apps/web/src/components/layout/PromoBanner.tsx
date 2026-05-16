'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/primitives/Button';

interface PromoBannerProps {
  endDate: Date;
}

const initialTimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

export function PromoBanner({ endDate }: PromoBannerProps) {
  const [timeLeft, setTimeLeft] = useState(initialTimeLeft);

  function calculateTimeLeft() {
    const difference = +endDate - +new Date();

    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-gradient-to-r from-[var(--accent-cta)] to-[var(--accent-dark)] text-white py-12">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex-1 text-center md:text-left">
            <div className="text-[24px] md:text-[32px] font-bold mb-2">
              🔥 Акция до 31 мая
            </div>
            <p className="text-[16px] md:text-[18px] opacity-95">
              Зимний комплект в подарок при заказе кондиционера Daikin или Mitsubishi
            </p>
          </div>

          {/* Countdown Timer */}
          <div className="flex gap-4">
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3 min-w-[70px]">
                <div className="text-[28px] font-bold">{timeLeft.days}</div>
                <div className="text-[12px] opacity-80">дней</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3 min-w-[70px]">
                <div className="text-[28px] font-bold">{String(timeLeft.hours).padStart(2, '0')}</div>
                <div className="text-[12px] opacity-80">часов</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3 min-w-[70px]">
                <div className="text-[28px] font-bold">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <div className="text-[12px] opacity-80">минут</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3 min-w-[70px]">
                <div className="text-[28px] font-bold">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <div className="text-[12px] opacity-80">секунд</div>
              </div>
            </div>
          </div>

          <Button variant="ghost" size="lg" className="bg-white text-[var(--accent-cta)] hover:bg-white/90 border-0">
            Выбрать модель
          </Button>
        </div>
      </div>
    </section>
  );
}
