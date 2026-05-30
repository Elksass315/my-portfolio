'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { skillCategories } from '@/lib/constants/profile';

export default function SkillsSection() {
  const t = useTranslations('skills');

  return (
    <section id="skills" className="bg-[var(--bg-secondary)] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading>{t('title')}</SectionHeading>
        <div className="grid gap-5 lg:grid-cols-2">
          {skillCategories.map(({ key, icon: Icon, skills }, index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <Card className="h-full p-6 hover:-translate-y-1 hover:shadow-[0_0_0_1px_var(--border),0_4px_24px_var(--accent-glow)]">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[var(--bg-elevated)] text-[var(--accent)]">
                    <Icon size={20} aria-hidden />
                  </span>
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                    {t(`categories.${key}`)}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
