'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useTransition } from 'react';

import { usePathname, useRouter } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { cn } from '@/lib/utils';

export function LangToggle() {
  const t = useTranslations('language');
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function switchLocale(nextLocale: Locale) {
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  }

  return (
    <div
      className="inline-flex h-9 items-center rounded-[4px] border border-[var(--border)] bg-[var(--bg-secondary)] p-1"
      aria-label={t('label')}
    >
      {(['en', 'ar'] as Locale[]).map((item) => (
        <button
          key={item}
          type="button"
          className={cn(
            'h-7 rounded-[2px] px-2 font-mono text-xs transition',
            locale === item
              ? 'bg-[var(--accent)] text-white'
              : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
          )}
          disabled={isPending}
          onClick={() => switchLocale(item)}
        >
          {item === 'en' ? t('english') : t('arabic')}
        </button>
      ))}
    </div>
  );
}
