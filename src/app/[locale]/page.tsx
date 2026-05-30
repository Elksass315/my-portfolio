import dynamic from 'next/dynamic';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';

import HeroSection from '@/components/sections/HeroSection';
import { routing } from '@/i18n/routing';
import { setRequestLocale } from 'next-intl/server';

const AboutSection = dynamic(() => import('@/components/sections/AboutSection'), {
  loading: () => <SectionFallback />
});
const SkillsSection = dynamic(() => import('@/components/sections/SkillsSection'), {
  loading: () => <SectionFallback />
});
const LanguagesToolsSection = dynamic(() => import('@/components/sections/LanguagesToolsSection'), {
  loading: () => <SectionFallback />
});
const ExperienceSection = dynamic(() => import('@/components/sections/ExperienceSection'), {
  loading: () => <SectionFallback />
});
const ProjectsSection = dynamic(() => import('@/components/sections/ProjectsSection'), {
  loading: () => <SectionFallback />
});
const GitHubStatsSection = dynamic(() => import('@/components/sections/GitHubStatsSection'), {
  loading: () => <SectionFallback />
});
const ContactSection = dynamic(() => import('@/components/sections/ContactSection'), {
  loading: () => <SectionFallback />
});

type PageParams = Promise<{ locale: string }>;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

function SectionFallback() {
  return (
    <section className="bg-[var(--bg-primary)] px-4 py-24 sm:px-6 lg:px-8" aria-hidden>
      <div className="mx-auto max-w-6xl">
        <div className="h-9 w-64 animate-pulse rounded-[4px] bg-[var(--bg-elevated)]" />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="h-48 animate-pulse rounded-[8px] bg-[var(--bg-secondary)]" />
          <div className="h-48 animate-pulse rounded-[8px] bg-[var(--bg-secondary)]" />
        </div>
      </div>
    </section>
  );
}

export default async function HomePage({ params }: { params: PageParams }) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <main>
      <HeroSection />
      <AboutSection />
      <LanguagesToolsSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <GitHubStatsSection />
      <ContactSection />
    </main>
  );
}
