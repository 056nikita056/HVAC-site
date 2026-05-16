interface ReviewCardProps {
  rating: number;
  name: string;
  location: string;
  product: string;
  date: string;
  text: string;
}

export function ReviewCard({ rating, name, location, product, date, text }: ReviewCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 border border-[var(--border-color)] shadow-sm hover:shadow-md transition-shadow duration-200 h-full">
      {/* Rating Stars */}
      <div className="flex items-center gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < rating ? 'text-[var(--warning)]' : 'text-gray-300'}>
            ⭐
          </span>
        ))}
      </div>

      {/* Author Info */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
          <h4 className="font-semibold text-[var(--text-primary)]">{name}</h4>
          <span className="text-[12px] text-[var(--text-muted)]">{date}</span>
        </div>
        <p className="text-[13px] text-[var(--text-secondary)]">
          {location} • {product}
        </p>
      </div>

      {/* Review Text */}
      <p className="text-[14px] text-[var(--text-primary)] leading-relaxed">
        "{text}"
      </p>
    </div>
  );
}
