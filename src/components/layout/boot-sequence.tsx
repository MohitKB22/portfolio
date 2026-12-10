import { liveProjects, projects } from '@/data';

/**
 * A terminal-style startup shown for about a second on someone's first visit
 * in a browser session, then it fades into the site. It never blocks clicks.
 *
 * BOOT_SCRIPT runs in <head>, before the first paint: on a repeat visit in the
 * same session, or with reduced motion, it marks <html> as `booted` and the
 * overlay is never drawn. Otherwise it records the visit for next time, and
 * marks the document booted once the intro has played (4 s), so pages opened
 * later in the session start their own animations straight away.
 */
export const BOOT_SCRIPT = `try{var d=document.documentElement;if(sessionStorage.getItem('mb-booted')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('booted')}else{sessionStorage.setItem('mb-booted','1');setTimeout(function(){d.classList.add('booted')},4000)}}catch(e){document.documentElement.classList.add('booted')}`;

export function BootSequence() {
  const lines = [
    { text: `loading ${projects.length} projects`, status: 'ok' },
    { text: `checking ${liveProjects.length} live systems`, status: 'ok' },
    { text: 'agent console', status: 'ready' },
  ];
  return (
    <div aria-hidden className="boot">
      <div className="w-[min(26rem,calc(100vw-3rem))] rounded-xl border border-line-strong bg-[#0a0f17] p-6 font-mono text-[0.8125rem] leading-7">
        <p className="boot-line text-subtle" style={{ ['--i' as string]: 0 }}>
          &gt; mohit-barse.portfolio
        </p>
        {lines.map((line, index) => (
          <p
            key={line.text}
            className="boot-line flex gap-2 text-ice"
            style={{ ['--i' as string]: index + 1 }}
          >
            <span className="shrink-0">{line.text}</span>
            <span aria-hidden className="min-w-0 flex-1 overflow-hidden text-line-strong">
              ..........................................
            </span>
            <span className="shrink-0">{line.status}</span>
          </p>
        ))}
        <p className="boot-line mt-3 text-teal" style={{ ['--i' as string]: lines.length + 1 }}>
          all systems online
        </p>
        <div className="boot-bar mt-4 h-1 overflow-hidden rounded-full bg-line">
          <span />
        </div>
      </div>
    </div>
  );
}
