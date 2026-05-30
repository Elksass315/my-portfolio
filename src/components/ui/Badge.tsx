import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/utils';

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
};

export function Badge({ children, className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[4px] border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)] transition duration-200 hover:scale-[1.05] hover:border-[var(--accent)] hover:text-[var(--text-primary)]',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
