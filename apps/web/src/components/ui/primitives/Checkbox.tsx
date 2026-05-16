import { InputHTMLAttributes, forwardRef } from 'react';
import { Check } from 'lucide-react';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className = '', ...props }, ref) => {
    return (
      <label className={`inline-flex items-center gap-2 cursor-pointer group ${className}`}>
        <div className="relative">
          <input
            ref={ref}
            type="checkbox"
            className="peer sr-only"
            {...props}
          />
          <div className="w-[18px] h-[18px] border-2 border-[var(--border-color)] rounded bg-white transition-all duration-200 peer-checked:bg-[var(--primary-brand)] peer-checked:border-[var(--primary-brand)] peer-focus:ring-2 peer-focus:ring-[var(--primary-brand)] peer-focus:ring-offset-1 peer-disabled:opacity-50 peer-disabled:cursor-not-allowed">
            <Check className="w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" strokeWidth={3} />
          </div>
        </div>
        {label && (
          <span className="text-[14px] text-[var(--text-primary)] select-none">{label}</span>
        )}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export { Checkbox };
