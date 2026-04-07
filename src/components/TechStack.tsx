import {
  siReact,
  siNextdotjs,
  siNodedotjs,
  siFlutter,
  siTypescript,
  siPostgresql,
  siKubernetes,
  siFirebase,
  siFigma,
  siPython,
  siDocker,
} from 'simple-icons'
import type { SimpleIcon } from 'simple-icons'

const stack: { icon: SimpleIcon; label: string }[] = [
  { icon: siReact, label: 'React' },
  { icon: siNextdotjs, label: 'Next.js' },
  { icon: siNodedotjs, label: 'Node.js' },
  { icon: siFlutter, label: 'Flutter' },
  {
    icon: { ...siReact, title: 'React Native', slug: 'reactnative' },
    label: 'React Native',
  },
  { icon: siTypescript, label: 'TypeScript' },
  { icon: siPostgresql, label: 'PostgreSQL' },
  { icon: siKubernetes, label: 'Kubernetes' },
  { icon: siFirebase, label: 'Firebase' },
  { icon: siFigma, label: 'Figma' },
  { icon: siPython, label: 'Python' },
  { icon: siDocker, label: 'Docker' },
]

export function TechStack() {
  return (
    <section className="border-t border-line bg-canvas px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-secondary">
          Tech stack
        </p>
        <h2 className="mt-4 font-sans text-[clamp(2rem,4vw,3rem)] font-semibold heading-tight text-ink-primary">
          Technologies We Use
        </h2>

        <ul className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:gap-12">
          {stack.map((item, i) => (
            <li
              key={item.label}
              className="group flex flex-col items-center gap-4 text-center"
            >
              <div
                className="icon-float flex h-12 w-12 items-center justify-center transform-gpu will-change-transform"
                style={{ animationDelay: `${(i % 12) * 0.2}s` }}
              >
                <svg
                  role="img"
                  aria-label={item.label}
                  className="h-12 w-12 opacity-90 transition-opacity duration-200 group-hover:opacity-100"
                  viewBox="0 0 24 24"
                  fill={`#${item.icon.hex}`}
                  shapeRendering="geometricPrecision"
                >
                  <title>{item.label}</title>
                  <path d={item.icon.path} />
                </svg>
              </div>
              <span className="font-mono text-xs font-medium tracking-tight text-ink-primary">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
