import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { z } from 'zod';

import { rateLimit } from '@/lib/rateLimit';

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  message: z.string().trim().min(10).max(5000)
});

const defaultWindowMs = 15 * 60 * 1000;
const defaultLimit = 5;

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const limit = Number(process.env.CONTACT_RATE_LIMIT_MAX ?? defaultLimit);
  const windowMs = Number(process.env.CONTACT_RATE_LIMIT_WINDOW_MS ?? defaultWindowMs);
  const limited = rateLimit(`contact:${ip}`, {
    limit: Number.isFinite(limit) && limit > 0 ? limit : defaultLimit,
    windowMs: Number.isFinite(windowMs) && windowMs > 0 ? windowMs : defaultWindowMs
  });

  if (!limited.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: 'rate_limited',
        retryAfterSeconds: Math.ceil((limited.resetAt - Date.now()) / 1000)
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(Math.ceil((limited.resetAt - Date.now()) / 1000))
        }
      }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'invalid_payload' }, { status: 400 });
  }

  const config = getEmailConfig();

  if (!config.ok) {
    console.error('Contact email configuration error:', config.error);
    return NextResponse.json({ ok: false, error: 'email_not_configured' }, { status: 500 });
  }

  const { name, email, message } = parsed.data;
  const transport = createTransport();

  try {
    await transport.sendMail({
      from: config.from,
      to: config.to,
      replyTo: email,
      subject: `Portfolio contact from ${name}`,
      text: buildTextMessage({ name, email, message }),
      html: buildHtmlMessage({ name, email, message })
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Contact email send failed:', error);
    return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 });
  }
}

function createTransport() {
  if (process.env.CONTACT_EMAIL_TEST_MODE === 'true') {
    return nodemailer.createTransport({ jsonTransport: true });
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

function getEmailConfig() {
  const to = process.env.CONTACT_EMAIL_TO;
  const from = process.env.CONTACT_EMAIL_FROM ?? process.env.SMTP_USER;

  if (!to) return { ok: false as const, error: 'Missing CONTACT_EMAIL_TO' };
  if (!from) return { ok: false as const, error: 'Missing CONTACT_EMAIL_FROM or SMTP_USER' };

  if (process.env.CONTACT_EMAIL_TEST_MODE === 'true') {
    return { ok: true as const, to, from };
  }

  const required = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS'] as const;
  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    return { ok: false as const, error: `Missing ${missing.join(', ')}` };
  }

  return { ok: true as const, to, from };
}

function getClientIp(request: NextRequest) {
  const forwardedFor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwardedFor || request.headers.get('x-real-ip') || 'unknown';
}

function buildTextMessage({ name, email, message }: z.infer<typeof contactSchema>) {
  return [`Name: ${name}`, `Email: ${email}`, '', 'Message:', message].join('\n');
}

function buildHtmlMessage({ name, email, message }: z.infer<typeof contactSchema>) {
  return `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111827">
      <h2>New portfolio contact message</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Message:</strong></p>
      <div style="white-space:pre-wrap;border-left:4px solid #2563eb;padding-left:16px">${escapeHtml(message)}</div>
    </div>
  `;
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
