'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { experience } from '@/lib/constants/profile';

export default function ExperienceSection() {
  const t = useTranslations('experience');

  return (
    <section id="experience" className="bg-[var(--bg-primary)] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading>{t('title')}</SectionHeading>
        <div className="relative ps-8">
          <span className="timeline-line" aria-hidden />
          <div className="grid gap-8">
            {experience.map((entry, index) => (
              <motion.article
                key={entry.key}
                className="relative rounded-[8px] border border-[var(--border)] bg-[var(--bg-secondary)] p-6"
                initial={{ opacity: 0, x: -28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <span
                  className="absolute top-7 h-3 w-3 rounded-full border-2 border-[var(--bg-primary)] bg-[var(--accent)] shadow-[0_0_18px_var(--accent-glow)] ltr:-left-[2.15rem] rtl:-right-[2.15rem]"
                  aria-hidden
                />
                <div className="mb-3 flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                      {t(`items.${entry.key}.company`)}
                    </h3>
                    <p className="text-[var(--accent)]">{t(`items.${entry.key}.role`)}</p>
                  </div>
                  <p className="font-mono text-sm text-[var(--text-muted)]">
                    {t(`items.${entry.key}.date`)}
                  </p>
                </div>
                <p className="leading-7 text-[var(--text-muted)]">
                  {t(`items.${entry.key}.description`)}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
