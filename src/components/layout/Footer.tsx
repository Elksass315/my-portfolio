'use client';

import { useTranslations } from 'next-intl';

import { socialLinks } from '@/lib/constants/profile';

export function Footer() {
  const t = useTranslations('common');

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-6 text-sm text-[var(--text-muted)] sm:px-6 md:grid-cols-3 lg:px-8">
        <p>{t('copyright')}</p>
        <p className="md:text-center">{t('builtWith')}</p>
        <div className="flex gap-3 md:justify-end">
          {socialLinks.map(({ key, icon: Icon, href }) => (
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={t('external')}
              className="rounded-[4px] border border-[var(--border)] p-2 text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
            >
              <Icon size={16} aria-hidden />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
