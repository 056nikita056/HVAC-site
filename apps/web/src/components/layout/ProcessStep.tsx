interface ProcessStepProps {
  number: number;
  icon: string;
  title: string;
  description: string;
  isLast?: boolean;
}

export function ProcessStep({ number, icon, title, description, isLast = false }: ProcessStepProps) {
  return (
    <div className="relative flex flex-col items-center text-center">
      {/* Step Number Circle */}
      <div className="w-16 h-16 rounded-full bg-[var(--primary-brand)] text-white flex items-center justify-center text-[24px] font-bold mb-4 relative z-10">
        {number}
      </div>

      {/* Connector Line */}
      {!isLast && (
        <div className="hidden md:block absolute top-8 left-[calc(50%+32px)] w-[calc(100%-64px)] h-0.5 border-t-2 border-dashed border-[var(--border-color)]" />
      )}

      {/* Icon */}
      <div className="text-[48px] mb-3">{icon}</div>

      {/* Content */}
      <h4 className="text-[18px] font-semibold text-[var(--text-primary)] mb-2">
        {title}
      </h4>
      <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed max-w-[280px]">
        {description}
      </p>
    </div>
  );
}
