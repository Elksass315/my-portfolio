# Architecture Baseline

## Application Shape

This is a Next.js App Router portfolio application using TypeScript, React, Tailwind CSS, next-intl, and server routes. The public experience is localized under `/en` and `/ar`.

## Source Organization

- `src/app/[locale]`: Localized layout and page entrypoints.
- `src/components`: Layout, provider, section, and UI components.
- `src/i18n`: next-intl routing, navigation, and request configuration.
- `src/lib`: Shared utilities, rate limiting, and portfolio constants.
- `src/messages`: Locale message catalogs.
- `public`: Static assets such as images and the CV PDF.

## Runtime Behavior

The contact form posts to `src/app/api/contact/route.ts`. The route validates input with Zod, applies an in-memory IP rate limit, and sends email through Nodemailer unless `CONTACT_EMAIL_TEST_MODE=true`.

## Styling

Global styles live in `src/styles/globals.css`. Components use Tailwind utility classes and shared UI primitives for repeatable layout and visual treatment.

## Internationalization

Locales are defined in `src/i18n/routing.ts`. Locale prefixes are always included, with English as the default locale and Arabic using RTL document direction.

## Deployment

Production builds use `next build` and `next-sitemap`. Docker uses Next standalone output through `output: 'standalone'`. Generated `.next` files and public sitemap artifacts are build output and should not be committed.

## Quality Baseline

The repository uses npm, ESLint, Prettier, TypeScript, Husky, lint-staged, Commitlint, and GitHub Actions. The expected local validation command is `npm run validate`.
