# My Portfolio

Personal portfolio website for Omar Elksass, built with Next.js, TypeScript, next-intl, Tailwind CSS, and a contact API backed by Nodemailer.

## Requirements

- Node.js 24.14.0, matching `.nvmrc`
- npm 11+
- Docker, optional for container workflows

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

The app runs at `http://localhost:3000`. Locale routes are available under `/en` and `/ar`.

## Environment

Copy `.env.example` to `.env.local` and set the SMTP values when the contact form should send real email.

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`: SMTP delivery settings.
- `CONTACT_EMAIL_TO`: Destination inbox for portfolio messages.
- `CONTACT_EMAIL_FROM`: Optional sender address. Defaults to `SMTP_USER`.
- `CONTACT_RATE_LIMIT_MAX`, `CONTACT_RATE_LIMIT_WINDOW_MS`: Contact API rate limit settings.
- `CONTACT_EMAIL_TEST_MODE`: Set to `true` for local/API testing without sending real email.
- `SITE_URL`: Public site URL used by metadata and sitemap generation.

## Scripts

```bash
npm run dev           # Start the local Next.js dev server
npm run build         # Build the app and generate sitemap files
npm run start         # Start the production server
npm run lint          # Run ESLint
npm run lint:fix      # Run ESLint with autofix
npm run typecheck     # Run TypeScript without emitting files
npm run format        # Format files with Prettier
npm run format:check  # Check formatting
npm run check         # Format check, lint, and typecheck
npm run validate      # Full local validation including build
```

## Quality Gates

This repo uses Husky, lint-staged, Commitlint, ESLint, Prettier, and TypeScript.

- Pre-commit runs lint-staged against staged files.
- Commit messages must follow Conventional Commits, for example `chore: add quality baseline`.
- Pre-push runs `npm run check`.
- GitHub Actions runs install, formatting, lint, typecheck, and build on pushes and pull requests.

## Docker

Build and run the production image:

```bash
docker build -t my-portfolio .
docker run --rm -p 3000:3000 --env-file .env.local my-portfolio
```

Use Compose for production-like local testing:

```bash
docker compose up app --build
```

Use Compose for containerized development:

```bash
docker compose up dev
```

The Compose development service runs on `http://localhost:3001` so it can coexist with the production-like service on port 3000.

## Deployment

The Dockerfile builds a standalone Next.js server. For platform deployments, set the same environment variables listed in `.env.example` and run `npm run build`. Generated `.next` output and sitemap files are intentionally ignored by Git.
