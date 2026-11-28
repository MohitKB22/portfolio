import { FaGithub, FaLinkedin, FaRegEnvelope, FaXTwitter } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import type { IconType } from 'react-icons';

/**
 * Social icons, resolved by the `icon` name used in `portfolio.json`. A static
 * map keeps the bundle tree-shakeable.
 */
export const socialIcons: Record<string, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  leetcode: SiLeetcode,
  twitter: FaXTwitter,
  mail: FaRegEnvelope,
};

export function SocialByName({ name, className }: { name: string; className?: string }) {
  const Icon = socialIcons[name] ?? FaRegEnvelope;
  return <Icon className={className} aria-hidden />;
}
