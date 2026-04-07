import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '../hooks/useGSAP'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    n: '01',
    title: 'Discover',
    desc: 'Deep-dive into your problem space',
    icon: (
      <path
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
        fill="currentColor"
      />
    ),
  },
  {
    n: '02',
    title: 'Design',
    desc: 'Architect before writing a single line',
    icon: (
      <path
        d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z"
        fill="currentColor"
      />
    ),
  },
  {
    n: '03',
    title: 'Build',
    desc: 'Sprint-based, full transparency',
    icon: (
      <path
        d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"
        fill="currentColor"
      />
    ),
  },
  {
    n: '04',
    title: 'Launch',
    desc: 'Deploy, monitor, iterate',
    icon: (
      <path
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
        fill="currentColor"
      />
    ),
  },
]

export function Process() {
  const scope = useGSAP((root) => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) {
      gsap.set(root.querySelectorAll('.process-step'), { opacity: 1, y: 0 })
      gsap.set(root.querySelectorAll('.line-grow-x'), { scaleX: 1 })
      gsap.set(root.querySelectorAll('.line-grow-y'), { scaleY: 1 })
      return
    }

    gsap.fromTo(
      root.querySelectorAll('.process-step'),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root,
          start: 'top 75%',
          once: true,
        },
      },
    )

    root.querySelectorAll('.line-grow-x').forEach((line) => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.8,
          ease: 'power2.inOut',
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: line,
            start: 'top 85%',
            once: true,
          },
        },
      )
    })

    root.querySelectorAll('.line-grow-y').forEach((line) => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.8,
          ease: 'power2.inOut',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: line,
            start: 'top 90%',
            once: true,
          },
        },
      )
    })
  }, [])

  return (
    <section ref={scope} className="border-t border-line bg-surface px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-sans text-[clamp(2rem,4vw,3rem)] font-semibold heading-tight text-ink-primary">
          How We Work
        </h2>

        <div className="mt-16 hidden gap-0 lg:flex lg:items-stretch">
          {steps.map((s, i) => (
            <div key={s.n} className="flex min-w-0 flex-1 items-stretch">
              <article className="process-step flex flex-1 flex-col rounded border border-line bg-canvas p-6 opacity-0 transition-shadow duration-200 hover:shadow-[0_0_0_1px_rgba(42,96,65,0.25)]">
                <svg
                  className="h-8 w-8 text-accent"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  {s.icon}
                </svg>
                <p className="mt-6 font-mono text-xs text-ink-secondary">{s.n}</p>
                <h3 className="mt-2 font-sans text-xl font-semibold text-ink-primary">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{s.desc}</p>
              </article>
              {i < steps.length - 1 && (
                <div
                  className="relative flex w-8 shrink-0 items-center self-center"
                  aria-hidden
                >
                  <div className="line-grow-x h-px w-full origin-left bg-gradient-to-r from-accent/40 to-line" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-0 lg:hidden">
          {steps.map((s, i) => (
            <div key={s.n}>
              <article className="process-step rounded border border-line bg-canvas p-6 opacity-0 transition-shadow duration-200 hover:shadow-[0_0_0_1px_rgba(42,96,65,0.25)]">
                <svg
                  className="h-8 w-8 text-accent"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  {s.icon}
                </svg>
                <p className="mt-6 font-mono text-xs text-ink-secondary">{s.n}</p>
                <h3 className="mt-2 font-sans text-xl font-semibold text-ink-primary">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-ink-secondary">{s.desc}</p>
              </article>
              {i < steps.length - 1 && (
                <div
                  className="mx-auto flex h-12 w-full justify-center py-2"
                  aria-hidden
                >
                  <div className="line-grow-y h-full w-px origin-top bg-gradient-to-b from-accent/40 to-line" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
