import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getProjectBySlug } from '@/data';
import { cn } from '@/lib/utils';

/**
 * How Controlplane is built, drawn from its case study's architecture list.
 * The first three layers are a stack (console → API → agent runtime) and the
 * last three are what the runtime calls, so they fan out side by side. On
 * small screens everything stacks. Layer names and details come straight from
 * projects.json, so the diagram cannot drift from the case study.
 *
 * Request pulses run down the stack and out to each service. Hovering a layer
 * lights the path a request takes to reach it (CSS :has rules in globals.css).
 */
const SLUG = 'controlplane';

function Layer({
  layer,
  detail,
  core = false,
  className,
}: {
  layer: string;
  detail: string;
  core?: boolean;
  className?: string;
}) {
  return (
    <li
      className={cn(
        'relative rounded-xl border px-4 py-3.5 transition-colors duration-200 hover:border-ice/60',
        core ? 'border-ice/45 bg-elevated' : 'border-line-strong bg-card',
        className,
      )}
    >
      <p className="text-sm font-semibold text-ink">{layer}</p>
      <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted">{detail}</p>
    </li>
  );
}

/** A short vertical connector between two stacked layers, with a request
 * pulse running down it (see `.flow-dot` in globals.css). */
function Connector({ index, className }: { index: number; className?: string }) {
  return (
    <li aria-hidden className={cn('flex justify-center', className)}>
      <span className={`arch-conn arch-conn-${index} relative h-6 w-px`}>
        <span className="flow-dot flow-dot-down" style={{ ['--i' as string]: index }} />
      </span>
    </li>
  );
}

export function ArchitectureDiagram({ className }: { className?: string }) {
  const project = getProjectBySlug(SLUG);
  if (!project || project.architecture.length < 4) return null;

  const stack = project.architecture.slice(0, 3);
  const services = project.architecture.slice(3);

  return (
    <figure
      aria-labelledby="architecture-heading"
      className={cn(
        'card-surface reveal grid gap-10 p-6 sm:p-8 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1.38fr)] lg:items-center lg:gap-12',
        className,
      )}
    >
      <figcaption>
        <h3
          id="architecture-heading"
          className="text-xl leading-tight font-bold tracking-[-0.02em] text-ink sm:text-2xl"
        >
          How {project.title} is built
        </h3>
        <p className="mt-3 max-w-[40ch] text-[0.9375rem] leading-relaxed text-muted">
          {project.architecture.length} layers, from the web console people use down to the data it
          keeps. Each one can be swapped without touching the others.
        </p>
        <Link
          href={`/projects/${project.slug}`}
          className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-ice hover:underline hover:underline-offset-4"
        >
          Read the case study <ArrowRight aria-hidden className="size-4" />
        </Link>
      </figcaption>

      <div>
        <ol
          aria-label={`${project.title} architecture, top to bottom`}
          className="arch flex flex-col"
        >
          {stack.map((item, index) => (
            <FragmentWithConnector
              key={item.layer}
              connector={index < stack.length - 1 ? index : null}
            >
              <Layer
                layer={item.layer}
                detail={item.detail}
                core={index === stack.length - 1}
                className={`arch-layer arch-layer-${index} lg:mx-auto lg:w-[72%]`}
              />
            </FragmentWithConnector>
          ))}

          {/* Fan-out from the runtime to the services it calls */}
          <li aria-hidden className="relative hidden h-10 lg:block">
            <svg viewBox="0 0 600 40" preserveAspectRatio="none" className="size-full" fill="none">
              <path
                className="arch-line arch-branch-0"
                d="M300 0V14H100V40"
                vectorEffect="non-scaling-stroke"
              />
              <path
                className="arch-line arch-branch-1"
                d="M300 0V40"
                vectorEffect="non-scaling-stroke"
              />
              <path
                className="arch-line arch-branch-2"
                d="M300 0V14H500V40"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <span className="flow-dot flow-dot-left" />
            <span className="flow-dot flow-dot-mid" />
            <span className="flow-dot flow-dot-right" />
          </li>
          <Connector index={2} className="lg:hidden" />

          <li className="list-none">
            <ol className="grid gap-0 lg:grid-cols-3 lg:gap-4">
              {services.map((item, index) => (
                <FragmentWithConnector
                  key={item.layer}
                  connector={index < services.length - 1 ? 3 + index : null}
                  connectorClassName="lg:hidden"
                >
                  <Layer
                    layer={item.layer}
                    detail={item.detail}
                    className={`arch-svc arch-svc-${index}`}
                  />
                </FragmentWithConnector>
              ))}
            </ol>
          </li>
        </ol>
      </div>
    </figure>
  );
}

function FragmentWithConnector({
  children,
  connector,
  connectorClassName,
}: {
  children: React.ReactNode;
  connector: number | null;
  connectorClassName?: string;
}) {
  return (
    <>
      {children}
      {connector === null ? null : <Connector index={connector} className={connectorClassName} />}
    </>
  );
}
