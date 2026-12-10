'use client';

import Link from 'next/link';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export type MapSkill = {
  name: string;
  level: 'core' | 'proficient' | 'working';
  evidence: string[];
};
export type MapGroup = { id: string; name: string; skills: MapSkill[] };
/** Where a skill is shown: a project (with its case study) or other evidence such as an internship. */
export type MapTarget = { id: string; label: string; href: string | null };

const LEVEL_LABEL: Record<MapSkill['level'], string> = {
  core: 'Core',
  proficient: 'Proficient',
  working: 'Working knowledge',
};

const CHIP: Record<MapSkill['level'], string> = {
  core: 'border-ice bg-ice text-night',
  proficient: 'border-ice/70 bg-transparent text-ice',
  working: 'border-line-strong bg-transparent text-muted',
};

type Line = { key: string; d: string };

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Every skill from the Skills page, grouped and shaded by depth. Pick a skill
 * (hover, focus or tap) and lines of light connect it to the projects that use
 * it (or the internship or course it came from), straight from its evidence
 * list, so each skill is shown, not claimed.
 * Lines are drawn on wide screens; on small screens the projects just light up.
 */
export function SkillsMap({ groups, targets }: { groups: MapGroup[]; targets: MapTarget[] }) {
  const first = groups[0]?.skills[0];
  const [active, setActive] = useState<MapSkill | null>(first ?? null);
  const [lines, setLines] = useState<Line[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef(new Map<string, HTMLButtonElement>());
  const targetRefs = useRef(new Map<string, HTMLElement>());

  const related = new Set(active?.evidence ?? []);

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container || !active || !window.matchMedia('(min-width: 1024px)').matches) {
      setLines([]);
      return;
    }
    const box = container.getBoundingClientRect();
    const chip = chipRefs.current.get(active.name)?.getBoundingClientRect();
    if (!chip) return;
    const x1 = chip.right - box.left;
    const y1 = chip.top + chip.height / 2 - box.top;
    const next: Line[] = [];
    for (const id of active.evidence) {
      const target = targetRefs.current.get(id)?.getBoundingClientRect();
      if (!target) continue;
      const x2 = target.left - box.left - 6;
      const y2 = target.top + target.height / 2 - box.top;
      const bend = Math.max(60, (x2 - x1) * 0.45);
      next.push({
        key: `${active.name}-${id}`,
        d: `M${x1} ${y1}C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`,
      });
    }
    setLines(next);
  }, [active]);

  useIsomorphicLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const observer = new ResizeObserver(() => measure());
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [measure]);

  return (
    <div ref={containerRef} className="relative">
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden size-full overflow-visible lg:block"
      >
        {lines.map((line) => (
          <path
            key={line.key}
            d={line.d}
            pathLength={1}
            className="constellation-line"
            fill="none"
            stroke="rgb(191 224 255 / 60%)"
            strokeWidth={1.25}
          />
        ))}
      </svg>

      {/* Content sits above the line layer, so lines run behind the chips */}
      <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.55fr)] lg:gap-24">
        <div className="grid content-start gap-x-10 gap-y-9 sm:grid-cols-2">
          {groups.map((group) => (
            <div key={group.id}>
              <h3 className="text-[0.9375rem] font-semibold text-ink [font-stretch:100%]">
                {group.name}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => {
                  const selected = active?.name === skill.name;
                  return (
                    <li key={skill.name}>
                      <button
                        type="button"
                        ref={(node) => {
                          if (node) chipRefs.current.set(skill.name, node);
                          else chipRefs.current.delete(skill.name);
                        }}
                        aria-pressed={selected}
                        onMouseEnter={() => setActive(skill)}
                        onFocus={() => setActive(skill)}
                        onClick={() => setActive(skill)}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[0.8125rem] font-medium transition-shadow',
                          CHIP[skill.level],
                          selected &&
                            'shadow-[0_0_0_3px_rgb(191_224_255/25%),0_0_18px_rgb(191_224_255/35%)]',
                        )}
                      >
                        {skill.name}
                        <span className="font-mono text-[0.6875rem] opacity-70">
                          {skill.evidence.length}
                        </span>
                        <span className="sr-only">
                          , {LEVEL_LABEL[skill.level]}, used in {skill.evidence.length} projects
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div>
          <p className="text-sm text-muted" aria-live="polite">
            {active ? (
              <>
                <span className="text-ink">{active.name}</span>: {describe(active, targets)}
              </>
            ) : (
              'Pick a skill to see where it is used'
            )}
          </p>
          <TargetList
            items={targets.filter((target) => target.href)}
            related={related}
            register={(id, node) => {
              if (node) targetRefs.current.set(id, node);
              else targetRefs.current.delete(id);
            }}
          />
          {targets.some((target) => !target.href) ? (
            <>
              <p className="mt-6 text-xs text-subtle">Work and courses</p>
              <TargetList
                items={targets.filter((target) => !target.href)}
                related={related}
                register={(id, node) => {
                  if (node) targetRefs.current.set(id, node);
                  else targetRefs.current.delete(id);
                }}
              />
            </>
          ) : null}
        </div>
      </div>

      <p aria-hidden className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-xs text-subtle">
        <span className="inline-flex items-center gap-2">
          <span className="size-2.5 rounded-[3px] bg-ice" /> Core
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2.5 rounded-[3px] border border-ice/70" /> Proficient
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2.5 rounded-[3px] border border-line-strong" /> Working knowledge
        </span>
        <span>The number is how many places it is used: projects, internships or courses.</span>
      </p>
    </div>
  );
}

function describe(skill: MapSkill, targets: MapTarget[]) {
  const projects = skill.evidence.filter((id) => targets.find((t) => t.id === id)?.href).length;
  const other = skill.evidence.length - projects;
  const p = `${projects} ${projects === 1 ? 'project' : 'projects'}`;
  return other ? `used in ${p} and ${other} more` : `used in ${p}`;
}

function TargetList({
  items,
  related,
  register,
}: {
  items: MapTarget[];
  related: Set<string>;
  register: (id: string, node: HTMLElement | null) => void;
}) {
  return (
    <ul className="mt-3 flex flex-col gap-1.5">
      {items.map((item) => {
        const on = related.has(item.id);
        const classes = cn(
          'inline-flex rounded-md border px-2.5 py-1 text-[0.8125rem] transition-colors duration-200',
          on ? 'border-ice/60 bg-ice/10 text-ink' : 'border-transparent text-subtle',
          item.href && !on && 'hover:text-muted',
        );
        return (
          <li key={item.id}>
            {item.href ? (
              <Link href={item.href} ref={(node) => register(item.id, node)} className={classes}>
                {item.label}
              </Link>
            ) : (
              <span ref={(node) => register(item.id, node)} className={classes}>
                {item.label}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
