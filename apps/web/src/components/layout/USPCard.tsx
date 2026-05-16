interface USPCardProps {
  icon: string;
  title: string;
  description: string;
}

export function USPCard({ icon, title, description }: USPCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 border border-[var(--border-color)] hover:shadow-md transition-shadow duration-200">
      <div className="text-[40px] mb-4">{icon}</div>
      <h4 className="text-[18px] font-semibold text-[var(--text-primary)] mb-2">
        {title}
      </h4>
      <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed">
        {description}
      </p>
    </div>
  );
}
