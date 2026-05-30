import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/utils';

type Variant = 'primary' | 'outline' | 'ghost';

const variants: Record<Variant, string> = {
  primary:
    'border-[var(--accent)] bg-[var(--accent)] text-white shadow-[0_0_24px_var(--accent-glow)] hover:bg-[color-mix(in_srgb,var(--accent)_88%,white)]',
  outline:
    'border-[var(--border)] bg-transparent text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-[var(--bg-elevated)]',
  ghost:
    'border-transparent bg-transparent text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
};

type ButtonBaseProps = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
};

type ButtonProps = ButtonBaseProps & ButtonHTMLAttributes<HTMLButtonElement>;
type ButtonLinkProps = ButtonBaseProps & AnchorHTMLAttributes<HTMLAnchorElement>;

export function Button({ children, className, variant = 'primary', ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border px-4 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--bg-primary)] disabled:pointer-events-none disabled:opacity-60',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  children,
  className,
  variant = 'primary',
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(
        'inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border px-4 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--bg-primary)]',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}
