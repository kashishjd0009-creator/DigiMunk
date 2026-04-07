const team = [
  { initials: 'DM', name: 'DigiMunk Core', role: 'Engineering' },
  { initials: 'UX', name: 'Product & UX', role: 'Design' },
  { initials: 'FS', name: 'Full-Stack', role: 'Delivery' },
]

export function About() {
  return (
    <section
      id="about"
      className="border-t border-line bg-surface px-5 py-24 md:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-secondary">
          About the company
        </p>
        <h2 className="mt-4 font-sans text-[clamp(2rem,4vw,3rem)] font-semibold heading-tight text-ink-primary">
          A Small Team. Serious Craft.
        </h2>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="space-y-6 text-ink-secondary">
            <p>
              DigiMunk is a software studio built for startups: small on
              headcount, huge on ownership. We ship full-stack—mobile, web, and
              cloud—without handing you a rotating cast of strangers.
            </p>
            <p>
              We&apos;ve lived the zero-to-one grind ourselves, so we bias to
              clarity: tight scopes, weekly demos, and code that won&apos;t
              embarrass you in six months.
            </p>
            <p>
              If you need a vendor, look elsewhere. If you want a partner who
              treats your launch like their reputation, we should talk.
            </p>
          </div>

          <div>
            <p className="font-display text-[30px] italic leading-snug text-ink-primary">
              Startup speed. Studio quality. Zero compromises.
            </p>

            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {team.map((m) => (
                <li
                  key={m.name}
                  className="rounded border border-line bg-canvas p-4 transition-shadow duration-200 hover:shadow-[0_0_0_1px_rgba(42,96,65,0.25)]"
                >
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-bg font-mono text-sm font-semibold text-accent"
                    aria-hidden
                  >
                    {m.initials}
                  </div>
                  <p className="mt-4 font-sans text-sm font-semibold text-ink-primary">
                    {m.name}
                  </p>
                  <p className="mt-1 font-sans text-sm text-ink-secondary">
                    {m.role}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
