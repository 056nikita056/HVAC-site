'use client';

import { X } from 'lucide-react';
import { useEffect } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function Modal({ isOpen, onClose, title, children, className = '' }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      <div className={`relative bg-white rounded-2xl shadow-[var(--shadow-modal)] w-full max-w-[560px] max-h-[90vh] overflow-hidden flex flex-col ${className}`}>
        <div className="flex items-center justify-between p-8 pb-4 flex-shrink-0">
          {title && (
            <h2 className="text-[24px] font-semibold text-[var(--text-primary)]">
              {title}
            </h2>
          )}
          <button
            onClick={onClose}
            className="ml-auto text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-200"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="px-8 pb-8 overflow-y-auto flex-1">
          {children}
        </div>
      </div>
    </div>
  );
}
