# Agent Instructions

## Project Context

This repository is a personal portfolio for Omar Elksass. Keep changes focused, preserve the existing Next.js App Router structure, and avoid unrelated design or content rewrites.

## Development Rules

- Use npm and keep `package-lock.json` updated.
- Follow the existing TypeScript, Tailwind, and component patterns.
- Keep generated files out of commits, especially `.next/**` and generated sitemap files.
- Do not commit real `.env` files or SMTP secrets.
- Prefer small, reviewable changes with clear Conventional Commit messages.

## Validation

Run the narrowest useful check while developing. Before handing off a larger change, run:

```bash
npm run validate
```

For Docker changes, also run:

```bash
docker build -t my-portfolio .
docker compose config
```

## Documentation

Update `README.md`, `CHANGELOG.md`, or `ARCHITECTURE_BASELINE.md` when behavior, setup, environment variables, deployment, or architecture changes.
