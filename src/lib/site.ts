import { portfolio } from '@/data';
import { resolveSiteUrl } from '@/lib/utils';

export const siteConfig = {
  name: portfolio.seo.siteName,
  title: portfolio.seo.defaultTitle,
  titleTemplate: portfolio.seo.titleTemplate,
  description: portfolio.seo.description,
  keywords: portfolio.seo.keywords,
  locale: portfolio.seo.locale,
  twitter: portfolio.seo.twitterHandle,
  url: resolveSiteUrl(),
  author: {
    name: portfolio.profile.name,
    email: portfolio.profile.email,
    github: 'https://github.com/MohitKB22',
    linkedin: 'https://www.linkedin.com/in/mohit-b-9a997b301/',
  },
} as const;
