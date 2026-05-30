'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { contactCards } from '@/lib/constants/profile';

type ContactValues = {
  name: string;
  email: string;
  message: string;
};

export default function ContactSection() {
  const t = useTranslations('contact');
  const [isSent, setIsSent] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, t('form.nameRequired')),
        email: z.string().email(t('form.emailInvalid')),
        message: z.string().min(10, t('form.messageRequired'))
      }),
    [t]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactValues>({
    resolver: zodResolver(schema)
  });

  async function onSubmit(values: ContactValues) {
    setIsSent(false);
    setServerError(null);

    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(values)
    });

    if (!response.ok) {
      setServerError(response.status === 429 ? t('form.rateLimited') : t('form.error'));
      return;
    }

    setIsSent(true);
    reset();
  }

  return (
    <section id="contact" className="bg-[var(--bg-primary)] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading>{t('title')}</SectionHeading>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45 }}
          >
            <p className="mb-8 text-lg leading-8 text-[var(--text-muted)]">{t('subtitle')}</p>
            <div className="mb-8 rounded-[8px] border border-[var(--border)] bg-[var(--bg-secondary)] p-5">
              <h3 className="mb-4 text-xl font-semibold text-[var(--text-primary)]">
                {t('findMe.title')}
              </h3>
              <div className="flex flex-col items-center justify-center gap-4 text-center sm:flex-row sm:text-start">
                <Image
                  src="https://media.giphy.com/media/LnQjpWaON8nhr21vNW/giphy.gif"
                  alt=""
                  width={60}
                  height={60}
                  unoptimized
                  aria-hidden
                  className="h-[60px] w-[60px] shrink-0"
                />
                <p className="text-base leading-7 text-[var(--text-muted)]">
                  <em>
                    <strong className="font-semibold text-[var(--text-primary)]">
                      {t('findMe.loveConnecting')}
                    </strong>{' '}
                    {t('findMe.middle')}{' '}
                    <strong className="font-semibold text-[var(--text-primary)]">
                      {t('findMe.happyMeet')}
                    </strong>{' '}
                    :)
                  </em>
                </p>
              </div>
            </div>
            <div className="grid gap-4">
              {contactCards.map(({ key, icon: Icon, value, href }) => (
                <a
                  key={key}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  className="flex items-center gap-4 rounded-[8px] border border-[var(--border)] bg-[var(--bg-secondary)] p-4 transition hover:border-[var(--accent)] hover:bg-[var(--bg-elevated)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[var(--bg-elevated)] text-[var(--accent)]">
                    <Icon size={18} aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm text-[var(--text-muted)]">
                      {t(`cards.${key}`)}
                    </span>
                    <span className="break-all text-[var(--text-primary)]">{value}</span>
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <Card className="card-glow w-full max-w-2xl p-6">
              <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)} noValidate>
                <label className="grid gap-2">
                  <span className="text-sm text-[var(--text-muted)]">{t('form.name')}</span>
                  <input
                    className="h-11 rounded-[4px] border border-[var(--border)] bg-[var(--bg-primary)] px-3 text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
                    {...register('name')}
                  />
                  {errors.name ? (
                    <span className="text-sm text-red-400">{errors.name.message}</span>
                  ) : null}
                </label>
                <label className="grid gap-2">
                  <span className="text-sm text-[var(--text-muted)]">{t('form.email')}</span>
                  <input
                    type="email"
                    className="h-11 rounded-[4px] border border-[var(--border)] bg-[var(--bg-primary)] px-3 text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
                    {...register('email')}
                  />
                  {errors.email ? (
                    <span className="text-sm text-red-400">{errors.email.message}</span>
                  ) : null}
                </label>
                <label className="grid gap-2">
                  <span className="text-sm text-[var(--text-muted)]">{t('form.message')}</span>
                  <textarea
                    rows={6}
                    className="resize-none rounded-[4px] border border-[var(--border)] bg-[var(--bg-primary)] px-3 py-3 text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
                    {...register('message')}
                  />
                  {errors.message ? (
                    <span className="text-sm text-red-400">{errors.message.message}</span>
                  ) : null}
                </label>

                <Button type="submit" className="h-12 w-full text-base" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <Loader2 className="animate-spin" size={16} aria-hidden />
                  ) : (
                    <Send size={16} aria-hidden />
                  )}
                  {isSubmitting ? t('form.sending') : t('form.submit')}
                </Button>

                {isSent ? (
                  <motion.div
                    className="rounded-[8px] border border-[color-mix(in_srgb,var(--terminal-green)_45%,transparent)] bg-[color-mix(in_srgb,var(--terminal-green)_10%,transparent)] p-4 text-sm"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 shrink-0 text-[var(--terminal-green)]"
                        size={20}
                        aria-hidden
                      />
                      <div>
                        <p className="font-semibold text-[var(--text-primary)]">
                          {t('form.successTitle')}
                        </p>
                        <p className="mt-1 leading-6 text-[var(--text-muted)]">
                          {t('form.success')}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
                {serverError ? (
                  <p className="flex items-start gap-2 rounded-[8px] border border-red-500/30 bg-red-500/10 p-3 text-sm leading-6 text-red-300">
                    <AlertCircle className="mt-0.5 shrink-0" size={16} aria-hidden />
                    {serverError}
                  </p>
                ) : null}
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
