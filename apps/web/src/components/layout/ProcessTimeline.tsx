interface TimelineStep {
  number: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface ProcessTimelineProps {
  steps: TimelineStep[];
}

export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <div className="bg-white rounded-xl p-8 border border-[var(--border-color)] shadow-[var(--shadow-card)]">
      <h2 className="text-[24px] font-bold text-[var(--text-primary)] mb-8 text-center">
        Как проходит монтаж
      </h2>

      <div className="grid md:grid-cols-6 gap-6 md:gap-4">
        {steps.map((step, index) => (
          <div key={step.number} className="relative">
            {/* Step */}
            <div className="flex flex-col items-center text-center">
              {/* Icon */}
              <div className="w-16 h-16 rounded-full bg-[var(--primary-light)] flex items-center justify-center mb-3 text-[var(--primary-brand)]">
                {step.icon}
              </div>

              {/* Number */}
              <div className="w-8 h-8 rounded-full bg-[var(--primary-brand)] text-white flex items-center justify-center font-semibold text-[14px] mb-3">
                {step.number}
              </div>

              {/* Title */}
              <h3 className="text-[14px] font-semibold text-[var(--text-primary)] mb-2">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-[12px] text-[var(--text-secondary)]">
                {step.description}
              </p>
            </div>

            {/* Connector */}
            {index < steps.length - 1 && (
              <div className="hidden md:block absolute top-8 left-[calc(50%+32px)] w-[calc(100%-64px)] h-0.5 bg-[var(--border-color)]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[var(--text-muted)]">
                  →
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
