/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: process.env.SITE_URL || 'https://omar-elksass.dev',
  generateRobotsTxt: true,
  alternateRefs: [
    {
      href: 'https://omar-elksass.dev/en',
      hreflang: 'en'
    },
    {
      href: 'https://omar-elksass.dev/ar',
      hreflang: 'ar'
    }
  ]
};

export default config;
