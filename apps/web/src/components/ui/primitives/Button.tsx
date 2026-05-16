import { ButtonHTMLAttributes, forwardRef } from 'react';
import { Loader2 } from 'lucide-react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading = false, icon = false, className = '', children, disabled, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variantStyles = {
      primary: 'bg-[var(--accent-cta)] text-white hover:bg-[var(--accent-dark)] focus:ring-[var(--accent-cta)] active:bg-[var(--accent-dark)]',
      secondary: 'border-2 border-[var(--primary-brand)] text-[var(--primary-brand)] bg-transparent hover:bg-[var(--primary-light)] focus:ring-[var(--primary-brand)] active:bg-[var(--primary-light)]',
      ghost: 'text-[var(--primary-brand)] bg-transparent hover:bg-[var(--primary-light)] focus:ring-[var(--primary-brand)] active:bg-[var(--primary-light)]',
      danger: 'bg-[var(--error)] text-white hover:opacity-90 focus:ring-[var(--error)] active:opacity-80',
    };

    const sizeStyles = icon
      ? {
          sm: 'h-8 w-8 text-[14px]',
          md: 'h-11 w-11 text-[16px]',
          lg: 'h-[52px] w-[52px] text-[18px]',
        }
      : {
          sm: 'h-8 px-3 text-[14px]',
          md: 'h-11 px-5 text-[16px]',
          lg: 'h-[52px] px-7 text-[18px]',
        };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
export type { ButtonProps, ButtonVariant, ButtonSize };
