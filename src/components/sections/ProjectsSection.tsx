'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { projects } from '@/lib/constants/profile';

export default function ProjectsSection() {
  const t = useTranslations('projects');

  return (
    <section id="projects" className="bg-[var(--bg-secondary)] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading>{t('title')}</SectionHeading>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.key}
              whileHover={{ y: -4 }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.42, delay: index * 0.08 }}
            >
              <Card className="group h-full overflow-hidden hover:shadow-[0_0_0_1px_var(--border),0_4px_24px_var(--accent-glow)]">
                <div className={`h-1.5 bg-gradient-to-r ${project.tone}`} />
                <div className="flex h-full flex-col p-6">
                  <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                    {t(`items.${project.key}.name`)}
                  </h3>
                  <p className="mt-3 flex-1 leading-7 text-[var(--text-muted)]">
                    {t(`items.${project.key}.description`)}
                  </p>
                  <span className="mt-5 inline-flex w-fit rounded-[4px] border border-[var(--accent)] bg-[var(--accent-glow)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]">
                    {t(`items.${project.key}.metric`)}
                  </span>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <Badge key={item}>{item}</Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
