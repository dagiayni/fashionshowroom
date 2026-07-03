'use client';

import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'rectangular' | 'circular' | 'text';
  width?: string | number;
  height?: string | number;
}

export default function Skeleton({
  className = '',
  variant = 'rectangular',
  width,
  height,
}: SkeletonProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden bg-[var(--color-bg-tertiary)]',
        variant === 'circular' && 'rounded-full',
        variant === 'rectangular' && 'rounded-[var(--radius-md)]',
        variant === 'text' && 'rounded h-4',
        className
      )}
      style={{ width, height }}
    >
      <div
        className="absolute inset-0 -translate-x-full animate-shimmer"
        style={{
          background:
            'linear-gradient(90deg, transparent, var(--color-accent-gold-light), transparent)',
          animation: 'shimmer 2s infinite',
        }}
      />
    </div>
  );
}

// ── Product Card Skeleton ───────────────────────────────────
export function ProductCardSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="w-full aspect-[3/4]" />
      <Skeleton variant="text" className="w-3/4 h-3" />
      <Skeleton variant="text" className="w-1/2 h-3" />
      <Skeleton variant="text" className="w-1/3 h-4" />
    </div>
  );
}

// ── Collection Card Skeleton ────────────────────────────────
export function CollectionCardSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="w-full aspect-[4/5]" />
      <Skeleton variant="text" className="w-2/3 h-5 mx-auto" />
      <Skeleton variant="text" className="w-1/2 h-3 mx-auto" />
    </div>
  );
}
