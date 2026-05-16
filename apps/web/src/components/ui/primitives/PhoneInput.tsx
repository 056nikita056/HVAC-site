'use client';

import { InputHTMLAttributes, forwardRef, useState } from 'react';
import { Phone } from 'lucide-react';

interface PhoneInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  error?: string;
  label?: string;
}

const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(
  ({ error, label, className = '', onChange, ...props }, ref) => {
    const [value, setValue] = useState('');

    const formatPhone = (input: string) => {
      const digits = input.replace(/\D/g, '');
      let formatted = '+7 (';

      if (digits.length > 1) {
        formatted += digits.substring(1, 4);
      }
      if (digits.length >= 4) {
        formatted += ') ' + digits.substring(4, 7);
      }
      if (digits.length >= 7) {
        formatted += '-' + digits.substring(7, 9);
      }
      if (digits.length >= 9) {
        formatted += '-' + digits.substring(9, 11);
      }

      return formatted;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const formatted = formatPhone(e.target.value);
      setValue(formatted);
      if (onChange) {
        const syntheticEvent = {
          ...e,
          target: { ...e.target, value: formatted }
        };
        onChange(syntheticEvent as React.ChangeEvent<HTMLInputElement>);
      }
    };

    return (
      <div className="w-full">
        {label && (
          <label className="block mb-1.5 text-[14px] font-medium text-[var(--text-primary)]">
            {label}
          </label>
        )}
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" />
          <input
            ref={ref}
            type="tel"
            value={value}
            onChange={handleChange}
            placeholder="+7 (___) ___-__-__"
            className={`w-full h-11 pl-11 pr-4 text-[16px] bg-white border rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-0 ${
              error
                ? 'border-[var(--error)] focus:ring-[var(--error)]'
                : 'border-[var(--border-color)] focus:border-[var(--primary-brand)] focus:ring-[var(--primary-brand)]'
            } disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-[var(--text-muted)] ${className}`}
            maxLength={18}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1 text-[12px] text-[var(--error)]">{error}</p>
        )}
      </div>
    );
  }
);

PhoneInput.displayName = 'PhoneInput';

export { PhoneInput };
