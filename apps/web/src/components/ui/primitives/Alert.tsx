'use client';

import { AlertCircle, CheckCircle, Info, X, AlertTriangle } from 'lucide-react';

type AlertVariant = 'success' | 'warning' | 'error' | 'info';

interface AlertProps {
  variant: AlertVariant;
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
}

export function Alert({ variant, children, onClose, className = '' }: AlertProps) {
  const variantStyles = {
    success: {
      bg: 'bg-[var(--success-light)]',
      border: 'border-[var(--success)]',
      text: 'text-[var(--success)]',
      icon: CheckCircle,
    },
    warning: {
      bg: 'bg-[var(--warning-light)]',
      border: 'border-[var(--warning)]',
      text: 'text-[var(--warning)]',
      icon: AlertTriangle,
    },
    error: {
      bg: 'bg-[var(--error-light)]',
      border: 'border-[var(--error)]',
      text: 'text-[var(--error)]',
      icon: AlertCircle,
    },
    info: {
      bg: 'bg-[var(--info-light)]',
      border: 'border-[var(--info)]',
      text: 'text-[var(--info)]',
      icon: Info,
    },
  };

  const { bg, border, text, icon: Icon } = variantStyles[variant];

  return (
    <div className={`flex items-start gap-3 p-4 ${bg} border ${border} rounded-lg ${className}`}>
      <Icon className={`w-5 h-5 ${text} flex-shrink-0 mt-0.5`} />
      <div className="flex-1 text-[14px] text-[var(--text-primary)]">
        {children}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className={`${text} hover:opacity-70 transition-opacity duration-200 flex-shrink-0`}
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
