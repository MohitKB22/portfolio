import { cn } from '@/lib/utils';
import { Reveal } from '@/components/motion/reveal';

interface SectionHeadingProps {
  /** Optional short context line above the title, in sentence case. */
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  as?: 'h1' | 'h2';
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  as: Heading = 'h2',
  id,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'flex max-w-3xl flex-col gap-3',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      {eyebrow ? <p className="text-sm font-medium text-violet">{eyebrow}</p> : null}

      <Heading
        id={id}
        className={cn(
          'font-semibold text-ink',
          Heading === 'h1'
            ? 'text-[2.5rem] leading-[1.08] sm:text-5xl lg:text-[3.5rem]'
            : 'text-[1.75rem] leading-[1.15] sm:text-[2.25rem]',
        )}
      >
        {title}
      </Heading>

      {description ? (
        <p className="max-w-[62ch] text-base leading-relaxed text-muted sm:text-[1.0625rem]">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
