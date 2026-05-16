'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/primitives/Input';
import { PhoneInput } from '@/components/ui/primitives/PhoneInput';
import { Textarea } from '@/components/ui/primitives/Textarea';
import { Checkbox } from '@/components/ui/primitives/Checkbox';
import { Button } from '@/components/ui/primitives/Button';

interface BookingFormProps {
  title?: string;
  subtitle?: string;
  onSubmit?: (data: any) => void;
}

export function BookingForm({
  title = "Записаться на монтаж",
  subtitle = "Монтаж вашего оборудования — даже если покупали не у нас",
  onSubmit
}: BookingFormProps) {
  const [selectedDate, setSelectedDate] = useState('2026-05-21');
  const [selectedTime, setSelectedTime] = useState('10:00-13:00');
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const dates = [
    { date: '2026-05-20', label: 'Вт 20 мая' },
    { date: '2026-05-21', label: 'Ср 21 мая' },
    { date: '2026-05-22', label: 'Чт 22 мая' },
    { date: '2026-05-23', label: 'Пт 23 мая' },
    { date: '2026-05-24', label: 'Сб 24 мая' },
    { date: '2026-05-25', label: 'Вс 25 мая' },
  ];

  const timeSlots = [
    { value: '10:00-13:00', label: '10:00–13:00', available: true },
    { value: '14:00-17:00', label: '14:00–17:00', available: true },
    { value: '17:00-20:00', label: '17:00–20:00', available: false },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedToTerms) {
      alert('Необходимо согласиться с политикой обработки данных');
      return;
    }
    if (onSubmit) {
      onSubmit({ selectedDate, selectedTime });
    } else {
      alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 md:p-8 border border-[var(--border-color)] shadow-[var(--shadow-card)]">
      <h2 className="text-[24px] font-bold text-[var(--text-primary)] mb-2">
        {title}
      </h2>
      <p className="text-[16px] text-[var(--text-secondary)] mb-6">
        {subtitle}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Имя *" placeholder="Иван Иванов" required />
        <PhoneInput label="Номер телефона *" />
        <Input label="Адрес *" placeholder="г. Тюмень, ул. Мельникайте, 123" required />
        <Input label="Какой кондиционер" placeholder="Бренд/модель (необязательно)" />

        {/* Date Picker */}
        <div>
          <label className="block text-[14px] font-medium text-[var(--text-primary)] mb-2">
            Дата монтажа *
          </label>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {dates.map((d) => (
              <button
                key={d.date}
                type="button"
                onClick={() => setSelectedDate(d.date)}
                className={`flex-shrink-0 px-4 py-2 rounded-lg text-[14px] font-medium transition-all ${
                  selectedDate === d.date
                    ? 'bg-[var(--primary-brand)] text-white'
                    : 'bg-[var(--bg-base)] text-[var(--text-primary)] hover:bg-[var(--primary-light)]'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Time Slots */}
        <div>
          <label className="block text-[14px] font-medium text-[var(--text-primary)] mb-2">
            Время *
          </label>
          <div className="grid grid-cols-3 gap-3">
            {timeSlots.map((slot) => (
              <button
                key={slot.value}
                type="button"
                disabled={!slot.available}
                onClick={() => slot.available && setSelectedTime(slot.value)}
                className={`px-4 py-3 rounded-lg text-[14px] font-medium transition-all ${
                  selectedTime === slot.value
                    ? 'bg-[var(--primary-brand)] text-white'
                    : slot.available
                    ? 'bg-[var(--bg-base)] text-[var(--text-primary)] hover:bg-[var(--primary-light)]'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                {slot.label}
                {!slot.available && <div className="text-[12px]">занято</div>}
              </button>
            ))}
          </div>
        </div>

        <Textarea
          label="Комментарий"
          placeholder="Тип стен, этаж, особенности объекта..."
          rows={3}
        />

        <Checkbox
          label="Согласен с политикой обработки данных"
          checked={agreedToTerms}
          onChange={(e) => setAgreedToTerms(e.target.checked)}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={!agreedToTerms}
        >
          Записаться на монтаж
        </Button>
      </form>
    </div>
  );
}
