interface SkeletonProps {
  variant?: 'text' | 'card' | 'product' | 'avatar';
  className?: string;
}

export function Skeleton({ variant = 'text', className = '' }: SkeletonProps) {
  const baseStyles = 'animate-pulse bg-gradient-to-r from-[#E2E6EA] via-[#F0F2F4] to-[#E2E6EA] bg-[length:200%_100%] rounded';

  if (variant === 'product') {
    return (
      <div className={`${className}`}>
        <div className={`${baseStyles} h-[220px] rounded-t-xl mb-4`} />
        <div className={`${baseStyles} h-3 w-1/3 mb-2`} />
        <div className={`${baseStyles} h-5 w-full mb-2`} />
        <div className={`${baseStyles} h-5 w-4/5 mb-3`} />
        <div className={`${baseStyles} h-3 w-1/4 mb-4`} />
        <div className={`${baseStyles} h-8 w-full mb-2`} />
        <div className={`${baseStyles} h-11 w-full rounded-lg`} />
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div className={`${baseStyles} h-32 ${className}`} />
    );
  }

  if (variant === 'avatar') {
    return (
      <div className={`${baseStyles} w-10 h-10 rounded-full ${className}`} />
    );
  }

  return (
    <div className={`${baseStyles} h-4 ${className}`} />
  );
}
