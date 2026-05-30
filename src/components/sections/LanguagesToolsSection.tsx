'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { languageTools } from '@/lib/constants/profile';

export default function LanguagesToolsSection() {
  const t = useTranslations('tools');

  return (
    <section id="languages-tools" className="bg-[var(--bg-secondary)] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          className="mb-10 text-center text-3xl font-bold text-[var(--text-primary)] md:text-4xl"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45 }}
        >
          <span aria-hidden>🚀</span> {t('title')}
        </motion.h2>

        <motion.div
          className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-5 sm:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.035 }
            }
          }}
        >
          {languageTools.map((tool) => (
            <motion.a
              key={tool.name}
              href={tool.href}
              target="_blank"
              rel="noreferrer"
              aria-label={t('openTool', { name: tool.name })}
              title={tool.name}
              className="flex h-24 w-24 items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--bg-primary)] transition duration-200 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_0_22px_var(--accent-glow)] focus:outline-none focus-visible:border-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent-glow)]"
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.35 } }
              }}
            >
              <Image
                src={tool.src}
                alt={tool.name}
                width={tool.size}
                height={tool.size}
                unoptimized
                className="h-auto max-h-20 w-auto max-w-20"
              />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
