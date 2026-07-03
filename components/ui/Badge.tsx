import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'gold' | 'success' | 'error' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
}

const variantClasses: Record<string, string> = {
  default: 'bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)]',
  gold: 'bg-[var(--color-accent-gold-light)] text-[var(--color-accent-gold)]',
  success: 'bg-emerald-50 text-[var(--color-accent-emerald)] dark:bg-emerald-950/30',
  error: 'bg-red-50 text-[var(--color-accent-ruby)] dark:bg-red-950/30',
  outline: 'bg-transparent border border-[var(--color-border-primary)] text-[var(--color-text-secondary)]',
};

const sizeClasses: Record<string, string> = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-3 py-1 text-xs',
};

export default function Badge({
  children,
  variant = 'default',
  size = 'sm',
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-sans font-semibold tracking-wider uppercase rounded-full',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </span>
  );
}
