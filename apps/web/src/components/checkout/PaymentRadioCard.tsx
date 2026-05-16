'use client';

interface PaymentRadioCardProps {
  id: string;
  name: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}

export function PaymentRadioCard({
  id,
  name,
  icon,
  title,
  description,
  checked,
  onChange,
}: PaymentRadioCardProps) {
  return (
    <label
      className={`flex items-start gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all ${
        checked
          ? 'border-[var(--primary-brand)] bg-[var(--primary-light)]'
          : 'border-[var(--border-color)] hover:border-[var(--text-muted)]'
      }`}
    >
      <input
        type="radio"
        id={id}
        name={name}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />

      <div className="flex-shrink-0 w-5 h-5 mt-0.5">
        <div
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
            checked ? 'border-[var(--primary-brand)]' : 'border-[var(--border-color)]'
          }`}
        >
          {checked && (
            <div className="w-2.5 h-2.5 bg-[var(--primary-brand)] rounded-full" />
          )}
        </div>
      </div>

      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[20px]">{icon}</span>
          <span className="text-[16px] font-semibold text-[var(--text-primary)]">
            {title}
          </span>
        </div>
        <p className="text-[14px] text-[var(--text-secondary)]">{description}</p>
      </div>
    </label>
  );
}
