import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/utils';

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-[8px] border border-[var(--border)] bg-[var(--bg-secondary)] transition duration-200',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
