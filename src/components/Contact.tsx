import { useState, type FormEvent } from 'react'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [brief, setBrief] = useState('')

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `Project inquiry from ${name || 'website'}`,
    )
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nProject brief:\n${brief}`,
    )
    window.location.href = `mailto:info@digimunk.com?subject=${subject}&body=${body}`
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line bg-canvas px-5 py-28 md:px-8"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_100%,rgba(42,96,65,0.07)_0%,transparent_70%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-2xl text-center">
        <h2 className="font-sans text-[clamp(48px,7vw,72px)] font-bold leading-tight heading-tight text-ink-primary">
          Ready to build something?
        </h2>
        <p className="mt-4 text-[17px] text-ink-secondary">
          Tell us what you&apos;re working on.
        </p>

        <form onSubmit={onSubmit} className="mt-14 text-left" noValidate>
          <div
            className={`float-label-wrap ${name ? 'has-value' : ''} relative mt-8 first:mt-0`}
          >
            <label htmlFor="contact-name" className="float-label">
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border-0 border-b-[1.5px] border-line bg-transparent pb-3 pt-6 text-ink-primary placeholder:text-transparent focus:border-accent focus:outline-none focus:ring-0"
              placeholder=" "
            />
          </div>

          <div
            className={`float-label-wrap ${email ? 'has-value' : ''} relative mt-10`}
          >
            <label htmlFor="contact-email" className="float-label">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-0 border-b-[1.5px] border-line bg-transparent pb-3 pt-6 text-ink-primary placeholder:text-transparent focus:border-accent focus:outline-none focus:ring-0"
              placeholder=" "
            />
          </div>

          <div
            className={`float-label-wrap ${brief ? 'has-value' : ''} relative mt-10`}
          >
            <label htmlFor="contact-brief" className="float-label">
              Project Brief
            </label>
            <textarea
              id="contact-brief"
              name="brief"
              rows={4}
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              className="w-full resize-y border-0 border-b-[1.5px] border-line bg-transparent pb-3 pt-6 text-ink-primary placeholder:text-transparent focus:border-accent focus:outline-none focus:ring-0"
              placeholder=" "
            />
          </div>

          <button
            type="submit"
            className="mt-10 w-full rounded-md bg-cta-bg py-4 font-sans text-base font-semibold text-cta-text transition-colors duration-200 hover:bg-accent"
          >
            Send Message →
          </button>
        </form>

        <p className="mt-10 text-sm text-ink-secondary">
          <a
            href="mailto:info@digimunk.com"
            className="text-ink-primary underline-offset-4 transition-colors hover:text-accent"
          >
            info@digimunk.com
          </a>
        </p>
      </div>
    </section>
  )
}
