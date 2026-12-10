import { liveProjects } from '@/data';
import { cn } from '@/lib/utils';
import { BackdropGrid, RadarExtras, type RadarContact } from './backdrop-field';

/**
 * Page background: a plotting surface. A fixed night layer, then (scrolling
 * with the page) a dot grid that fades out below the fold and a set of range
 * rings in the top-right corner, like the scope on an instrument panel.
 *
 * On the home page the grid lights up around the pointer, a radar beam turns
 * through the rings and each live project pings as a contact (see
 * backdrop-field.tsx). Everywhere else it is static.
 */

/** Where each live project sits on the scope: [bearing°, range]. Chosen so the
 * contacts land clear of the hero's text and console on a desktop screen. */
const CONTACT_POSITIONS: [number, number][] = [
  [100, 150],
  [140, 260],
  [175, 560],
  [215, 640],
  [235, 640],
  [30, 200],
];

const contacts: RadarContact[] = liveProjects
  .slice(0, CONTACT_POSITIONS.length)
  .map((project, index) => ({
    title: project.title,
    bearing: CONTACT_POSITIONS[index]![0],
    range: CONTACT_POSITIONS[index]![1],
  }));

export function Backdrop({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none', className)}>
      <div className="fixed inset-0 -z-10 bg-night" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(48rem_30rem_at_78%_-8%,var(--ice-wash),transparent_70%)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[60rem] overflow-hidden">
        <BackdropGrid />
        <div className="absolute -top-[22rem] -right-[30rem] size-[72rem] sm:-top-[18rem] sm:-right-[22rem]">
          <svg viewBox="0 0 1300 1300" fill="none" className="absolute inset-0 size-full">
            <g stroke="var(--ring)">
              <circle cx="650" cy="650" r="180" />
              <circle cx="650" cy="650" r="300" />
              <circle cx="650" cy="650" r="420" />
              <circle cx="650" cy="650" r="540" />
              <circle cx="650" cy="650" r="640" />
              <path d="M650 0v1300M0 650h1300" />
            </g>
            <g stroke="rgb(191 224 255 / 18%)">
              <path d="M650 8v16M650 1276v16M8 650h16M1276 650h16" />
            </g>
          </svg>
          <RadarExtras contacts={contacts} />
        </div>
      </div>
    </div>
  );
}
