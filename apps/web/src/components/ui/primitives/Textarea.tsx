import { TextareaHTMLAttributes, forwardRef } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
  label?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ error, label, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block mb-1.5 text-[14px] font-medium text-[var(--text-primary)]">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={`w-full min-h-[88px] px-4 py-3 text-[16px] bg-white border rounded-lg transition-all duration-200 resize-y focus:outline-none focus:ring-2 focus:ring-offset-0 ${
            error
              ? 'border-[var(--error)] focus:ring-[var(--error)]'
              : 'border-[var(--border-color)] focus:border-[var(--primary-brand)] focus:ring-[var(--primary-brand)]'
          } disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-[var(--text-muted)] ${className}`}
          {...props}
        />
        {error && (
          <p className="mt-1 text-[12px] text-[var(--error)]">{error}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export { Textarea };
