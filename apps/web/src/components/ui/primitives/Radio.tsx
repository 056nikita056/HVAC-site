import { InputHTMLAttributes, forwardRef } from 'react';

interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ label, className = '', ...props }, ref) => {
    return (
      <label className={`inline-flex items-center gap-2 cursor-pointer group ${className}`}>
        <div className="relative">
          <input
            ref={ref}
            type="radio"
            className="peer sr-only"
            {...props}
          />
          <div className="w-[18px] h-[18px] border-2 border-[var(--border-color)] rounded-full bg-white transition-all duration-200 peer-checked:border-[var(--primary-brand)] peer-focus:ring-2 peer-focus:ring-[var(--primary-brand)] peer-focus:ring-offset-1 peer-disabled:opacity-50 peer-disabled:cursor-not-allowed relative flex items-center justify-center before:content-[''] before:w-2.5 before:h-2.5 before:bg-[var(--primary-brand)] before:rounded-full before:scale-0 before:opacity-0 before:transition-all before:duration-200 before:ease-in-out peer-checked:before:scale-100 peer-checked:before:opacity-100" />

        </div>
        {label && (
          <span className="text-[14px] text-[var(--text-primary)] select-none">{label}</span>
        )}
      </label>
    );
  }
);

Radio.displayName = 'Radio';

export { Radio };
