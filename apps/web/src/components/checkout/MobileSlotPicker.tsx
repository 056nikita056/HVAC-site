'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';

interface DateSlot {
  date: string;
  label: string;
  dayLabel: string;
}

interface TimeSlot {
  value: string;
  label: string;
  available: boolean;
}

interface MobileSlotPickerProps {
  dates: DateSlot[];
  timeSlots: TimeSlot[];
  onSelect?: (date: string, time: string) => void;
}

export function MobileSlotPicker({ dates, timeSlots, onSelect }: MobileSlotPickerProps) {
  const [selectedDate, setSelectedDate] = useState(dates[2]?.date || dates[0]?.date);
  const [selectedTime, setSelectedTime] = useState(timeSlots.find(s => s.available)?.value || '');

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    if (selectedTime) {
      onSelect?.(date, selectedTime);
    }
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    if (selectedDate) {
      onSelect?.(selectedDate, time);
    }
  };

  return (
    <div className="space-y-4">
      {/* Date Row - Horizontal Scroll */}
      <div>
        <label className="block text-[14px] font-medium text-[var(--text-primary)] mb-2">
          Дата монтажа
        </label>
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
          {dates.map((date) => (
            <button
              key={date.date}
              onClick={() => handleDateSelect(date.date)}
              className={`flex-shrink-0 px-4 py-3 rounded-lg transition-all ${
                selectedDate === date.date
                  ? 'bg-[var(--primary-brand)] text-white scale-105'
                  : 'bg-[var(--bg-base)] text-[var(--text-primary)] hover:bg-[var(--primary-light)]'
              }`}
              style={{
                animation: selectedDate === date.date ? 'scale 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)' : 'none',
                minWidth: '80px',
              }}
            >
              <div className="text-[12px] font-medium">{date.dayLabel}</div>
              <div className="text-[16px] font-semibold">{date.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Time Slots - Full Width */}
      <div>
        <label className="block text-[14px] font-medium text-[var(--text-primary)] mb-2">
          Время
        </label>
        <div className="space-y-3">
          {timeSlots.map((slot) => (
            <button
              key={slot.value}
              disabled={!slot.available}
              onClick={() => slot.available && handleTimeSelect(slot.value)}
              className={`w-full h-[52px] rounded-lg font-medium transition-all flex items-center justify-between px-4 ${
                selectedTime === slot.value && slot.available
                  ? 'bg-[var(--success)] text-white'
                  : slot.available
                  ? 'bg-[var(--bg-base)] text-[var(--text-primary)] hover:bg-[var(--primary-light)]'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-[16px]">{slot.label}</span>
                {slot.available ? (
                  <span className="text-[14px] font-normal opacity-80">Свободно</span>
                ) : (
                  <span className="text-[14px] font-normal line-through">Занято</span>
                )}
              </div>
              {selectedTime === slot.value && slot.available && (
                <Check className="w-5 h-5" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
