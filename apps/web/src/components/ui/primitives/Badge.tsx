interface BadgeProps {
  variant: 'hit' | 'new' | 'discount' | 'winter' | 'quiet' | 'in-stock' | 'on-order' | 'with-install';
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant, children, className = '' }: BadgeProps) {
  const variantStyles = {
    'hit': 'bg-[var(--accent-cta)] text-white',
    'new': 'bg-[var(--primary-brand)] text-white',
    'discount': 'bg-[var(--error)] text-white',
    'winter': 'bg-[#EEF6FF] text-[var(--primary-brand)]',
    'quiet': 'bg-[var(--success)] text-white',
    'in-stock': 'border border-[var(--success)] text-[var(--success)] bg-transparent',
    'on-order': 'border border-[var(--warning)] text-[var(--warning)] bg-transparent',
    'with-install': 'border border-[#9333EA] text-[#9333EA] bg-transparent',
  };

  return (
    <span className={`inline-flex items-center h-5 px-2.5 rounded text-[10px] font-medium ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
}
