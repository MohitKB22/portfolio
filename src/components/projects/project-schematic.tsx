import type { ComponentType } from 'react';
import { cn } from '@/lib/utils';

/**
 * A line drawing of what each featured system does, in the console's colours:
 * ice for the system, amber where it waits on a person, teal for live data.
 * Decorative only; the row beside it carries the content.
 */

const ICE = '#BFE0FF';
const AMBER = '#FFB547';
const TEAL = '#6EE7B7';

/** Controlplane: an agent graph with nine nodes, one of them an approval gate. */
function AgentGraph() {
  const nodes: [number, number][] = [
    [34, 90],
    [88, 90],
    [146, 44],
    [146, 90],
    [146, 136],
    [204, 44],
    [204, 136],
    [250, 90],
  ];
  return (
    <svg viewBox="0 0 280 180" fill="none" stroke={ICE} strokeWidth="1.2">
      <g strokeOpacity="0.45">
        <path d="M43 90h33M98 84l38-34M100 90h37M98 96l38 34M155 44h40M155 136h40M213 44l30 40M213 136l30-40M155 90h41M214 90h27" />
      </g>
      <g fill="#0c131e">
        {nodes.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={cx === 88 ? 12 : 9} />
        ))}
      </g>
      <circle cx="205" cy="90" r="10" stroke={AMBER} fill="rgb(255 181 71 / 15%)" />
      <circle cx="88" cy="90" r="4" fill={ICE} stroke="none" />
    </svg>
  );
}

/** PRIVIA: a desktop window asking permission before it acts. */
function PermissionPrompt() {
  return (
    <svg viewBox="0 0 280 180" fill="none" stroke={ICE} strokeWidth="1.2">
      <rect x="40" y="30" width="200" height="120" rx="10" strokeOpacity="0.45" />
      <path d="M40 52h200" strokeOpacity="0.3" />
      <circle cx="54" cy="41" r="3" strokeOpacity="0.4" />
      <rect
        x="70"
        y="70"
        width="140"
        height="62"
        rx="8"
        stroke={AMBER}
        fill="rgb(255 181 71 / 8%)"
      />
      <path d="M84 88h80M84 98h56" stroke={AMBER} strokeOpacity="0.7" />
      <rect x="84" y="110" width="44" height="12" rx="4" fill={AMBER} stroke="none" />
      <rect x="134" y="110" width="40" height="12" rx="4" stroke={AMBER} strokeOpacity="0.7" />
    </svg>
  );
}

/** AI Inference Observatory: latency lines with one spike marked. */
function LatencyChart() {
  return (
    <svg viewBox="0 0 280 180" fill="none" strokeWidth="1.3">
      <g stroke={ICE} strokeOpacity="0.12">
        <path d="M30 40h220M30 80h220M30 120h220M30 150h220" />
      </g>
      <path
        d="M30 128 50 122l20 4 20-16 20 6 20-18 20 6 20-34 20 14 20-8 20 12 20-8"
        stroke={ICE}
      />
      <path
        d="M30 140 50 138l20 1 20-7 20 2 20-8 20 2 20-10 20 4 20-2 20 4 20-3"
        stroke={TEAL}
        strokeOpacity="0.8"
      />
      <path d="M170 70v80" stroke={AMBER} strokeDasharray="3 4" strokeOpacity="0.6" />
      <circle cx="170" cy="70" r="4" fill={AMBER} />
    </svg>
  );
}

/** Any other system: a small pipeline. */
function Pipeline() {
  return (
    <svg viewBox="0 0 280 180" fill="none" stroke={ICE} strokeWidth="1.2">
      <g strokeOpacity="0.45">
        <path d="M58 90h42M134 90h42M210 90h28" />
      </g>
      <rect x="22" y="72" width="36" height="36" rx="8" />
      <rect x="100" y="72" width="34" height="36" rx="8" />
      <rect x="176" y="72" width="34" height="36" rx="8" />
      <circle cx="248" cy="90" r="10" stroke={TEAL} />
    </svg>
  );
}

const DRAWINGS: Record<string, ComponentType> = {
  controlplane: AgentGraph,
  privia: PermissionPrompt,
  'ai-inference-observatory': LatencyChart,
};

export function ProjectSchematic({ slug, className }: { slug: string; className?: string }) {
  const Drawing = DRAWINGS[slug] ?? Pipeline;
  return (
    <div
      aria-hidden
      className={cn(
        'overflow-hidden rounded-2xl border border-line bg-[radial-gradient(circle_at_50%_50%,rgb(191_224_255/6%),transparent_70%),#0c131e] [&_svg]:size-full',
        className,
      )}
    >
      <Drawing />
    </div>
  );
}
