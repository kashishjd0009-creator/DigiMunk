export function Blog() {
  return (
    <section
      id="blog"
      className="border-t border-line bg-canvas px-5 py-20 md:px-8"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-secondary">
          Blog
        </p>
        <h2 className="mt-3 font-sans text-2xl font-bold text-ink-primary heading-tight">
          Notes &amp; essays — coming soon
        </h2>
        <p className="mt-4 text-ink-secondary">
          We&apos;re writing about shipping MVPs, stack choices, and lessons
          from the field. Check back shortly, or{' '}
          <a href="#contact" className="text-ink-primary underline-offset-4 hover:text-accent">
            get in touch
          </a>{' '}
          if you&apos;d like to talk now.
        </p>
      </div>
    </section>
  )
}
