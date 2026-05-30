'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { GitHubCalendar } from 'react-github-calendar';

const githubUrl = 'https://github.com/Elksass315';

const statsCards = [
  {
    altKey: 'streak',
    src: 'https://github-readme-streak-stats.herokuapp.com/?user=Elksass315&theme=radical&border=7F3FBF&background=0D1117',
    width: 700,
    height: 220,
    className: 'mx-auto max-w-3xl'
  },
  {
    altKey: 'contribution',
    src: 'http://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=Elksass315&theme=radical',
    width: 900,
    height: 260,
    className: 'mx-auto max-w-4xl'
  },
  {
    altKey: 'stats',
    src: 'https://denvercoder1-github-readme-stats.vercel.app/api?username=Elksass315&show_icons=true&count_private=true&theme=react&border_color=7F3FBF&bg_color=0D1117&title_color=F85D7F&icon_color=F8D866',
    width: 495,
    height: 192,
    className: ''
  },
  {
    altKey: 'languages',
    src: 'https://denvercoder1-github-readme-stats.vercel.app/api/top-langs/?username=Elksass315&langs_count=8&layout=compact&theme=react&border_color=7F3FBF&bg_color=0D1117&title_color=F85D7F&icon_color=F8D866',
    width: 495,
    height: 192,
    className: ''
  },
  {
    altKey: 'activity',
    src: "https://github-readme-activity-graph.vercel.app/graph?username=Elksass315&custom_title=Elksass's%20GitHub%20Activity%20Graph&bg_color=0D1117&color=7F3FBF&line=7F3FBF&point=7F3FBF&area_color=FFFFFF&title_color=FFFFFF&area=true",
    width: 1200,
    height: 420,
    className: 'md:col-span-2'
  }
] as const;

export default function GitHubStatsSection() {
  const t = useTranslations('githubStats');

  return (
    <section id="github-stats" className="bg-[var(--bg-primary)] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          className="mb-10 text-center text-3xl font-bold text-[var(--text-primary)] md:text-4xl"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45 }}
        >
          {t('title')}
        </motion.h2>

        <div className="grid gap-5">
          {statsCards.slice(0, 2).map((card, index) => (
            <motion.a
              key={card.altKey}
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className={`block overflow-hidden rounded-[8px] border border-[var(--border)] bg-[#0d1117] transition hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_0_24px_var(--accent-glow)] ${card.className}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <Image
                src={card.src}
                alt={t(`alt.${card.altKey}`)}
                width={card.width}
                height={card.height}
                unoptimized
                className="h-auto w-full"
              />
            </motion.a>
          ))}

          <div className="grid gap-5 md:grid-cols-2">
            {statsCards.slice(2).map((card, index) => (
              <motion.a
                key={card.altKey}
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className={`block overflow-hidden rounded-[8px] border border-[var(--border)] bg-[#0d1117] transition hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_0_24px_var(--accent-glow)] ${card.className}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <Image
                  src={card.src}
                  alt={t(`alt.${card.altKey}`)}
                  width={card.width}
                  height={card.height}
                  unoptimized
                  className="h-auto w-full"
                />
              </motion.a>
            ))}
          </div>
          <motion.div
            className="overflow-hidden rounded-[8px] border border-[var(--border)] bg-[#0d1117] p-5 shadow-[0_0_24px_rgba(127,63,191,0.12)]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
          >
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                  {t('liveTitle')}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{t('liveDescription')}</p>
              </div>
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="w-fit text-sm font-medium text-[var(--accent)] transition hover:text-[var(--text-primary)]"
              >
                {t('viewProfile')}
              </a>
            </div>

            <div className="overflow-x-auto pb-2">
              <GitHubCalendar
                username="Elksass315"
                year="last"
                colorScheme="dark"
                blockSize={12}
                blockMargin={4}
                blockRadius={2}
                fontSize={12}
                showWeekdayLabels={['mon', 'wed', 'fri']}
                theme={{
                  dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353']
                }}
                labels={{
                  totalCount: t.raw('totalCount') as string,
                  legend: {
                    less: t('less'),
                    more: t('more')
                  }
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
