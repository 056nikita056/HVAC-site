import { InputHTMLAttributes, forwardRef } from 'react';

interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

const Switch = forwardRef<HTMLInputElement, SwitchProps>(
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
          <div className="w-10 h-[22px] bg-[#CBD5E0] rounded-full transition-all duration-200 peer-checked:bg-[var(--primary-brand)] peer-focus:ring-2 peer-focus:ring-[var(--primary-brand)] peer-focus:ring-offset-1 peer-disabled:opacity-50 peer-disabled:cursor-not-allowed relative">
            <div className="w-[18px] h-[18px] bg-white rounded-full shadow-md absolute top-[2px] left-[2px] transition-all duration-200 ease-in-out peer-checked:translate-x-[18px]" />
          </div>
        </div>
        {label && (
          <span className="text-[14px] text-[var(--text-primary)] select-none">{label}</span>
        )}
      </label>
    );
  }
);

Switch.displayName = 'Switch';

export { Switch };
