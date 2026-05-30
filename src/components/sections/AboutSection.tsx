'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

const highlights = [
  { key: 'programming', icon: '✌️' },
  { key: 'writing', icon: '💖' },
  { key: 'improving', icon: '🌱' },
  { key: 'backend', icon: '🌱' }
] as const;

export default function AboutSection() {
  const t = useTranslations('about');

  return (
    <section id="about" className="bg-[var(--bg-primary)] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl border-t border-[var(--border)] pt-7">
        <motion.h2
          className="flex items-center gap-3 border-b border-[var(--border)] pb-5 text-3xl font-bold text-[var(--text-primary)] md:text-4xl"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45 }}
        >
          <span aria-hidden>🙋‍♂️</span>
          {t('title')}
        </motion.h2>

        <div className="grid gap-10 pt-6 lg:grid-cols-[minmax(0,0.86fr)_minmax(360px,1fr)] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5 }}
          >
            <p className="max-w-2xl text-base leading-8 text-[var(--text-muted)] md:text-lg">
              {t('body')}
            </p>

            <ul className="mt-7 grid gap-6">
              {highlights.map(({ key, icon }) => (
                <li
                  key={key}
                  className="flex items-start gap-4 text-base leading-7 text-[var(--text-primary)]"
                >
                  <span className="mt-0.5 w-6 shrink-0 text-xl leading-none" aria-hidden>
                    {icon}
                  </span>
                  <span>{t(`highlights.${key}`)}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="overflow-hidden rounded-[4px] border border-[var(--border)] bg-white"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <Image
              src="/about.png"
              alt={t('visualAlt')}
              width={800}
              height={600}
              className="h-auto w-full object-contain"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
