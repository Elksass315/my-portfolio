'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useEffect, useMemo, useState } from 'react';

import { ButtonLink } from '@/components/ui/Button';
import { heroBadges, profileLinks, typewriterKeys } from '@/lib/constants/profile';
import { cn } from '@/lib/utils';

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } }
};

function Typewriter() {
  const t = useTranslations('hero.roles');
  const words = useMemo(() => typewriterKeys.map((key) => t(key)), [t]);
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    const timeout = window.setTimeout(
      () => {
        if (!isDeleting && charIndex < currentWord.length) {
          setCharIndex((value) => value + 1);
          return;
        }

        if (!isDeleting && charIndex === currentWord.length) {
          setIsDeleting(true);
          return;
        }

        if (isDeleting && charIndex > 0) {
          setCharIndex((value) => value - 1);
          return;
        }

        setIsDeleting(false);
        setWordIndex((value) => (value + 1) % words.length);
      },
      isDeleting ? 45 : charIndex === currentWord.length ? 1100 : 72
    );

    return () => window.clearTimeout(timeout);
  }, [charIndex, isDeleting, wordIndex, words]);

  return (
    <span className="inline-flex min-h-[1.2em] items-center font-mono text-2xl font-semibold text-[var(--accent)] md:text-4xl">
      {words[wordIndex].slice(0, charIndex)}
      <span className="cursor-blink ms-1 h-[1em] w-[2px] bg-[var(--terminal-green)]" aria-hidden />
    </span>
  );
}

export default function HeroSection() {
  const t = useTranslations('hero');
  const common = useTranslations('common');

  return (
    <section
      id="hero"
      className="tech-grid relative flex min-h-[100svh] items-center overflow-hidden px-4 pt-16 sm:px-6 md:min-h-[clamp(620px,78svh,760px)] lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,var(--bg-primary)_92%)]" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <Image
          src="/logo.png"
          alt=""
          width={720}
          height={720}
          aria-hidden
          priority
          className="h-[min(84vw,680px)] w-[min(84vw,680px)] object-contain opacity-[0.09] mix-blend-screen drop-shadow-[0_0_70px_var(--accent-glow)] md:translate-y-4"
        />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-20 mx-auto h-72 max-w-4xl bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_18%,transparent),transparent_68%)] blur-2xl" />

      <div className="relative mx-auto flex w-full max-w-6xl justify-center py-16 text-center md:py-12">
        <div className="absolute end-4 top-12 hidden flex-col gap-3 lg:flex">
          {heroBadges.slice(0, 3).map((badge, index) => (
            <span
              key={badge}
              className={cn(
                'float-slow rounded-full border border-[var(--accent)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-primary)] shadow-[0_0_18px_var(--accent-glow)]',
                index === 1 && 'float-delay'
              )}
            >
              {badge}
            </span>
          ))}
        </div>
        <div className="absolute bottom-12 start-6 hidden flex-col gap-3 lg:flex">
          {heroBadges.slice(3).map((badge, index) => (
            <span
              key={badge}
              className={cn(
                'float-slow rounded-full border border-[var(--accent)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-primary)] shadow-[0_0_18px_var(--accent-glow)]',
                index === 2 && 'float-delay'
              )}
            >
              {badge}
            </span>
          ))}
        </div>

        <motion.div
          className="mx-auto max-w-3xl"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            className="mb-4 font-mono text-sm uppercase text-[var(--text-muted)]"
            variants={item}
          >
            {t('eyebrow')}
          </motion.p>
          <motion.h1
            className="mb-5 text-5xl font-bold text-[var(--text-primary)] md:text-7xl"
            variants={item}
          >
            {common('name')}
          </motion.h1>
          <motion.div className="mb-6" variants={item}>
            <Typewriter />
          </motion.div>
          <motion.p
            className="mx-auto mb-8 max-w-2xl text-lg text-[var(--text-muted)] md:text-xl"
            variants={item}
          >
            {t('summary')}
          </motion.p>
          <motion.div
            className="flex flex-col items-center justify-center gap-3 sm:flex-row"
            variants={item}
          >
            <ButtonLink href="#projects">
              {t('viewWork')}
              <ArrowDown size={16} aria-hidden />
            </ButtonLink>
            <ButtonLink href={profileLinks.cv} variant="outline" download>
              {t('downloadCv')}
              <Download size={16} aria-hidden />
            </ButtonLink>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
