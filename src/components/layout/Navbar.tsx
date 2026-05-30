'use client';

import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/Button';
import { navItems } from '@/lib/constants/profile';
import { cn } from '@/lib/utils';

import { LangToggle } from './LangToggle';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const tNav = useTranslations('nav');
  const tCommon = useTranslations('common');
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    return scrollY.on('change', (latest) => setIsScrolled(latest > 12));
  }, [scrollY]);

  useEffect(() => {
    const sections = ['hero', ...navItems.map((item) => item.id)]
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-28% 0px -60% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const links = navItems.map((item) => (
    <a
      key={item.id}
      href={`#${item.id}`}
      className={cn(
        'text-sm transition hover:text-[var(--text-primary)]',
        activeId === item.id ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
      )}
      onClick={() => setIsOpen(false)}
    >
      {tNav(item.labelKey)}
    </a>
  ));

  return (
    <motion.header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors',
        isScrolled
          ? 'border-[var(--border)] bg-[color-mix(in_srgb,var(--bg-primary)_82%,transparent)] backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      )}
      animate={{ boxShadow: isScrolled ? '0 8px 32px rgba(0,0,0,0.16)' : '0 0 0 rgba(0,0,0,0)' }}
      transition={{ duration: 0.25 }}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="flex items-center gap-2 font-mono text-sm font-semibold text-[var(--text-primary)]"
        >
          <Image
            src="/logo.png"
            alt={tCommon('name')}
            width={32}
            height={32}
            className="h-8 w-8 rounded-[6px] border border-[var(--border)] object-cover"
            priority
          />
          <span>
            {tCommon('logo')}
            <span className="cursor-blink text-[var(--accent)]">|</span>
          </span>
        </a>

        <div className="hidden items-center gap-6 md:flex">{links}</div>

        <div className="hidden items-center gap-2 md:flex">
          <LangToggle />
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LangToggle />
          <ThemeToggle />
          <Button
            type="button"
            variant="ghost"
            className="h-9 w-9 px-0"
            aria-label={isOpen ? tNav('close') : tNav('menu')}
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </Button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            className="fixed inset-x-0 top-16 z-40 border-b border-[var(--border)] bg-[var(--bg-primary)] px-4 py-8 md:hidden"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-6 text-lg">{links}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
