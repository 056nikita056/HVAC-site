'use client';

import { useEffect, useState } from 'react';
import { CheckCircle, Info, AlertTriangle, XCircle, X } from 'lucide-react';

export type ToastVariant = 'success' | 'info' | 'warning' | 'error';

interface ToastProps {
  variant: ToastVariant;
  message: string;
  duration?: number;
  onClose?: () => void;
  showClose?: boolean;
}

export function Toast({
  variant,
  message,
  duration = 4000,
  onClose,
  showClose = true,
}: ToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => {
          onClose?.();
        }, 300);
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose?.();
    }, 300);
  };

  const config = {
    success: {
      icon: CheckCircle,
      bgColor: 'bg-[var(--success)]',
      textColor: 'text-white',
    },
    info: {
      icon: Info,
      bgColor: 'bg-[var(--info)]',
      textColor: 'text-white',
    },
    warning: {
      icon: AlertTriangle,
      bgColor: 'bg-[var(--warning)]',
      textColor: 'text-white',
    },
    error: {
      icon: XCircle,
      bgColor: 'bg-[var(--error)]',
      textColor: 'text-white',
    },
  };

  const { icon: Icon, bgColor, textColor } = config[variant];

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-full shadow-[var(--shadow-modal)] transition-all duration-300 ${bgColor} ${textColor} ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
      style={{
        animation: isVisible ? 'slideInUp 0.3s ease-out, fadeIn 0.3s ease-out' : 'none',
        minHeight: '56px',
      }}
    >
      {/* Icon */}
      <Icon className="w-5 h-5 flex-shrink-0" />

      {/* Message */}
      <span className="text-[15px] font-medium flex-1">{message}</span>

      {/* Close Button */}
      {showClose && (
        <button
          onClick={handleClose}
          className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors flex-shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

interface ToastContainerProps {
  toasts: Array<{
    id: string;
    variant: ToastVariant;
    message: string;
  }>;
  onRemove: (id: string) => void;
}

export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  return (
    <>
      {/* Mobile: bottom-center */}
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-3 md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            variant={toast.variant}
            message={toast.message}
            onClose={() => onRemove(toast.id)}
          />
        ))}
      </div>

      {/* Desktop: top-right */}
      <div className="hidden md:flex fixed top-20 right-6 z-50 flex-col gap-3">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            variant={toast.variant}
            message={toast.message}
            onClose={() => onRemove(toast.id)}
          />
        ))}
      </div>
    </>
  );
}
