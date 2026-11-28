import { z } from 'zod';

/* -------------------------------------------------------------------------- *
 *  Zod schemas — the contract every piece of portfolio content obeys.
 *  Content is validated at module load, so a malformed JSON edit fails the
 *  build instead of silently rendering an empty section in production.
 *
 *  Rule for every number on the site: it must point at a source. Project
 *  metrics carry an optional `note` saying where the figure comes from, and
 *  skills carry the projects that evidence them.
 * -------------------------------------------------------------------------- */

export const availabilitySchema = z.object({
  status: z.enum(['available', 'open', 'unavailable']),
  label: z.string(),
  detail: z.string(),
});

export const focusAreaSchema = z.object({
  title: z.string(),
  description: z.string(),
});

export const profileSchema = z.object({
  name: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  initials: z.string(),
  title: z.string(),
  headline: z.string(),
  intro: z.string(),
  tagline: z.string(),
  about: z.array(z.string()).min(1),
  principles: z.array(z.string()).min(1),
  focusAreas: z.array(focusAreaSchema).length(3),
  avatar: z.string().min(1),
  avatarLocal: z.string(),
  location: z.string(),
  locality: z.string(),
  region: z.string(),
  countryCode: z.string().length(2),
  timezone: z.string(),
  email: z.string().email(),
  availability: availabilitySchema,
  pronouns: z.string(),
  languages: z.array(z.string()),
});

export const socialSchema = z.object({
  name: z.string(),
  url: z.string(),
  icon: z.string(),
  handle: z.string(),
});

export const navItemSchema = z.object({ label: z.string(), href: z.string() });

export const experienceSchema = z.object({
  id: z.string(),
  role: z.string(),
  company: z.string(),
  companyUrl: z.string().url().nullable(),
  logoText: z.string(),
  location: z.string(),
  type: z.string(),
  start: z.string(),
  end: z.string().nullable(),
  current: z.boolean(),
  summary: z.string(),
  highlights: z.array(z.string()).min(1),
  stack: z.array(z.string()),
});

export const educationSchema = z.object({
  id: z.string(),
  institution: z.string(),
  degree: z.string(),
  field: z.string(),
  location: z.string(),
  start: z.string(),
  end: z.string(),
  score: z.string().nullable(),
  scoreLabel: z.string().nullable(),
  logoText: z.string(),
  highlights: z.array(z.string()),
});

/** Descriptive proficiency instead of self-assessed percentages. */
export const skillLevelSchema = z.enum(['core', 'proficient', 'working']);

export const skillSchema = z.object({
  name: z.string(),
  level: skillLevelSchema,
  /** Project slugs (from projects.json) or plain-text sources that evidence the skill. */
  evidence: z.array(z.string()).min(1),
});

export const skillGroupSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  skills: z.array(skillSchema).min(1),
});

export const achievementSchema = z.object({
  title: z.string(),
  description: z.string(),
  metric: z.string(),
  href: z.string().nullable(),
  linkLabel: z.string().nullable(),
  date: z.string(),
});

export const certificationSchema = z.object({
  name: z.string(),
  issuer: z.string(),
  platform: z.string(),
  year: z.string().nullable(),
  url: z.string().url().nullable(),
  skills: z.array(z.string()),
});

export const portfolioSchema = z.object({
  profile: profileSchema,
  social: z.array(socialSchema),
  navigation: z.array(navItemSchema),
  experience: z.array(experienceSchema),
  education: z.array(educationSchema),
  skillLevels: z.object({
    core: z.object({ label: z.string(), description: z.string() }),
    proficient: z.object({ label: z.string(), description: z.string() }),
    working: z.object({ label: z.string(), description: z.string() }),
  }),
  skillGroups: z.array(skillGroupSchema),
  achievements: z.array(achievementSchema),
  certifications: z.array(certificationSchema),
  thesis: z.object({
    title: z.string(),
    subtitle: z.string(),
    author: z.string(),
    date: z.string(),
    url: z.string().url(),
    articleSlug: z.string(),
    facts: z.array(z.object({ label: z.string(), value: z.string() })),
  }),
  contact: z.object({
    heading: z.string(),
    subheading: z.string(),
    topics: z.array(z.string()),
  }),
  seo: z.object({
    siteName: z.string(),
    defaultTitle: z.string(),
    titleTemplate: z.string(),
    description: z.string(),
    keywords: z.array(z.string()),
    locale: z.string(),
    twitterHandle: z.string(),
  }),
});

export const projectMetricSchema = z.object({
  label: z.string(),
  value: z.string(),
  /** Where the number comes from, e.g. "README test section" or "synthetic data". */
  note: z.string().optional(),
});

export const projectSchema = z.object({
  slug: z.string(),
  title: z.string(),
  tagline: z.string(),
  category: z.string(),
  featured: z.boolean(),
  year: z.string(),
  status: z.enum(['active', 'archived', 'wip']),
  repo: z.string(),
  github: z.string().url(),
  /** Only a deployment that was opened and seen working. Never a guess. */
  demo: z.string().url().nullable(),
  demoLabel: z.string().optional(),
  demoNote: z.string().optional(),
  problem: z.string(),
  solution: z.string(),
  architecture: z.array(z.object({ layer: z.string(), detail: z.string() })).min(1),
  features: z.array(z.string()).min(1),
  highlights: z.array(z.string()).min(1),
  stack: z.array(z.string()).min(1),
  metrics: z.array(projectMetricSchema),
  results: z.string(),
  limitations: z.array(z.string()),
});

export const archivedRepoSchema = z.object({
  name: z.string(),
  repo: z.string(),
  github: z.string().url(),
  description: z.string(),
  language: z.string(),
});

export const projectsSchema = z.object({
  /** ISO date on which every `demo` URL below was last opened and checked. */
  linksVerified: z.string(),
  projects: z.array(projectSchema).min(3),
  archive: z.array(archivedRepoSchema),
});

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Enter your full name (at least 2 characters).')
    .max(80, 'Keep your name under 80 characters.'),
  email: z.string().trim().email('Enter a valid email address, like name@company.com.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Add a short subject (at least 3 characters).')
    .max(120, 'Keep the subject under 120 characters.'),
  message: z
    .string()
    .trim()
    .min(20, 'Write at least 20 characters so I know how to help.')
    .max(4000, 'Keep the message under 4,000 characters.'),
  /** Hidden field. People never see it; bots that fill every input do. */
  honeypot: z.string().max(0).optional(),
  /** Epoch milliseconds when the form was first rendered. */
  startedAt: z.number().int().positive().optional(),
});

export type Profile = z.infer<typeof profileSchema>;
export type Social = z.infer<typeof socialSchema>;
export type NavItem = z.infer<typeof navItemSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Education = z.infer<typeof educationSchema>;
export type SkillLevel = z.infer<typeof skillLevelSchema>;
export type Skill = z.infer<typeof skillSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type Achievement = z.infer<typeof achievementSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type Portfolio = z.infer<typeof portfolioSchema>;
export type Project = z.infer<typeof projectSchema>;
export type ProjectMetric = z.infer<typeof projectMetricSchema>;
export type ArchivedRepo = z.infer<typeof archivedRepoSchema>;
export type ContactFormValues = z.infer<typeof contactFormSchema>;
