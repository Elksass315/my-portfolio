import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from 'next';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'techstack-generator.vercel.app'
      },
      {
        protocol: 'https',
        hostname: 'skillicons.dev'
      },
      {
        protocol: 'https',
        hostname: 'media.giphy.com'
      },
      {
        protocol: 'https',
        hostname: 'github-readme-streak-stats.herokuapp.com'
      },
      {
        protocol: 'http',
        hostname: 'github-profile-summary-cards.vercel.app'
      },
      {
        protocol: 'https',
        hostname: 'denvercoder1-github-readme-stats.vercel.app'
      },
      {
        protocol: 'https',
        hostname: 'github-readme-activity-graph.vercel.app'
      }
    ]
  }
};

export default withNextIntl(nextConfig);
