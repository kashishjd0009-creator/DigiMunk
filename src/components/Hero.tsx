import gsap from 'gsap'
import { useGSAP } from '../hooks/useGSAP'

const MARQUEE_ITEMS = [
  'React',
  'Node.js',
  'Flutter',
  'UI/UX',
  'MVP Development',
  'Cloud',
  'React Native',
  'Next.js',
] as const

/** Same width as Paperback Logic: one pass of labels + seam dot (feeds into copy #2). */
function MarqueeStrip({
  duplicate = false,
  stripId,
}: {
  duplicate?: boolean
  stripId: string
}) {
  return (
    <div
      className="flex shrink-0 items-center gap-x-10 md:gap-x-14"
      aria-hidden={duplicate}
    >
      {MARQUEE_ITEMS.map((label, i) => (
        <span
          key={`${stripId}-${label}-${i}`}
          className="inline-flex items-center text-marquee-text"
        >
          {i > 0 && (
            <span className="mx-3 select-none text-marquee-dot md:mx-4">·</span>
          )}
          <span className="whitespace-nowrap font-mono text-sm">{label}</span>
        </span>
      ))}
      <span
        className="inline-flex shrink-0 items-center select-none text-marquee-dot"
        aria-hidden
      >
        <span className="mx-3 md:mx-4">·</span>
      </span>
    </div>
  )
}

function Word({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span className="inline-block overflow-hidden pb-1 align-baseline">
      <span className={`hero-word-inner inline-block ${className}`.trim()}>
        {children}
      </span>
    </span>
  )
}

export function Hero() {
  const scope = useGSAP((root) => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) {
      gsap.set(root.querySelectorAll('.hero-word-inner'), {
        yPercent: 0,
        opacity: 1,
      })
      gsap.set(root.querySelectorAll('.hero-after'), {
        opacity: 1,
        y: 0,
      })
      return
    }

    gsap.fromTo(
      root.querySelectorAll('.hero-word-inner'),
      { yPercent: 100, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.1,
      },
    )

    gsap.fromTo(
      root.querySelectorAll('.hero-after'),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.85,
      },
    )
  }, [])

  return (
    <section
      ref={scope}
      id="top"
      className="grain relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-canvas px-5 pb-28 pt-28 md:px-8"
    >
      <div className="relative z-[1] mx-auto max-w-5xl text-center">
        <h1 className="font-sans text-[clamp(2.65rem,6.75vw,5.5rem)] font-medium leading-[1.05] heading-tight text-ink-primary">
          <span className="block">
            <Word>We</Word> <Word>Build</Word>
          </span>
          <span className="mt-1 block font-display italic text-[clamp(2.65rem,6.75vw,5.5rem)] text-ink-primary">
            <Word className="font-display italic">Digital</Word>{' '}
            <Word className="font-display italic">Products</Word>
          </span>
          <span className="mt-1 block">
            <Word>That</Word> <Word>Work.</Word>
          </span>
        </h1>

        <p className="hero-after mx-auto mt-8 max-w-xl text-ink-secondary">
          Software development studio. From idea to launch.
        </p>

        <div className="hero-after mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#services"
            className="rounded-full border border-line px-7 py-3 text-sm font-medium text-ink-primary transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            See Our Services
          </a>
          <a
            href="#contact"
            className="rounded-full bg-cta-bg px-7 py-3 text-sm font-medium text-cta-text transition-colors duration-200 hover:bg-accent"
          >
            Hire Us
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-t border-line/80 py-5">
        <div
          className="marquee-track font-mono text-sm text-ink-primary/90"
          role="region"
          aria-label="Technologies we work with"
        >
          <div className="marquee flex w-max flex-nowrap">
            <MarqueeStrip stripId="a" />
            <MarqueeStrip stripId="b" duplicate />
          </div>
        </div>
      </div>
    </section>
  )
}
