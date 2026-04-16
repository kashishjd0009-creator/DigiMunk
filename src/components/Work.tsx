const featuredCase = {
  title: "Bill's Daddy",
  meta: 'AI · Expense tracking',
  desc: 'AI-powered receipt and invoice scanning with expense tracking, bank statement imports, and tax-ready exports.',
  href: 'https://billsdaddy.com/',
}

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

        <div className="mt-12 max-w-3xl">
          <a
            href={featuredCase.href}
            target="_blank"
            rel="noreferrer"
            className="block"
          >
            <article className="group overflow-hidden rounded border border-line bg-canvas transition-shadow duration-200 hover:shadow-[0_0_0_1px_rgba(42,96,65,0.25)]">
              <div className="p-6">
                <h3 className="font-mono text-2xl font-semibold text-ink-primary">
                  {featuredCase.title}
                </h3>
                <p className="mt-2 font-mono text-xs text-ink-secondary">
                  {featuredCase.meta}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {featuredCase.desc}
                </p>
              </div>
            </article>
          </a>
        </div>
      </div>
    </section>
  )
}
