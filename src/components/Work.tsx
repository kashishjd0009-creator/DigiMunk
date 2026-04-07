const cases = [
  {
    title: 'Fintech onboarding',
    meta: 'Web · Compliance',
    pattern: 'M0 0h100v100H0z',
  },
  {
    title: 'Logistics dashboard',
    meta: 'React · Maps',
    pattern: 'M10 10h80v80H10z',
  },
  {
    title: 'Health companion app',
    meta: 'Flutter · HIPAA-aware',
    pattern: 'M50 10 L90 90 H10 Z',
  },
]

export function Work() {
  return (
    <section
      id="work"
      className="border-t border-line bg-surface px-5 py-20 md:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-secondary">
          Selected work
        </p>
        <h2 className="mt-3 font-sans text-[clamp(28px,4vw,42px)] font-bold heading-tight text-ink-primary">
          Recent engagements
        </h2>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {cases.map((c) => (
            <li key={c.title}>
              <article className="group h-full rounded border border-line bg-canvas p-6 transition-shadow duration-200 hover:shadow-[0_0_0_1px_rgba(42,96,65,0.25)]">
                <svg
                  className="h-24 w-full text-accent/40 transition duration-200 group-hover:text-accent/60"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path d={c.pattern} fill="currentColor" opacity="0.35" />
                </svg>
                <h3 className="mt-6 font-sans text-lg font-semibold text-ink-primary">
                  {c.title}
                </h3>
                <p className="mt-2 font-mono text-xs text-ink-secondary">
                  {c.meta}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
