import { useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '../hooks/useGSAP'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    n: '01',
    title: 'Web Applications',
    desc: 'Fast, accessible SPAs and dashboards—React, Next.js, and APIs that scale with you.',
  },
  {
    n: '02',
    title: 'Mobile Apps (iOS & Android)',
    desc: 'Flutter and React Native builds with polish: offline-first when it matters, analytics when you need them.',
  },
  {
    n: '03',
    title: 'UI/UX Design',
    desc: 'Flows before pixels. We map journeys, then ship interfaces that feel inevitable.',
  },
  {
    n: '04',
    title: 'MVP Development',
    desc: 'Scope tight, ship fast, learn in production—without painting yourself into a corner.',
  },
  {
    n: '05',
    title: 'Tech Consulting',
    desc: 'Architecture reviews, stack decisions, and honest answers when “best practice” isn’t best for you.',
  },
  {
    n: '06',
    title: 'Cloud Infrastructure',
    desc: 'AWS, containers, and observability—boring reliability so your launches stay uneventful.',
  },
  {
    n: '07',
    title: 'Staff Augmentation',
    desc: 'Senior engineers who embed with your team and leave the codebase better than they found it.',
  },
  {
    n: '08',
    title: 'Digital Products (End-to-End)',
    desc: 'From discovery to launch: one accountable team for the whole product lifecycle.',
  },
]

export function Services() {
  const [open, setOpen] = useState<string | null>(null)
  const scope = useGSAP((root) => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) {
      gsap.set(root.querySelectorAll('.service-row'), { opacity: 1, y: 0 })
      return
    }

    gsap.fromTo(
      root.querySelectorAll('.service-row'),
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root,
          start: 'top 80%',
          once: true,
        },
      },
    )
  }, [])

  return (
    <section
      ref={scope}
      id="services"
      className="border-t border-line bg-surface px-5 py-24 md:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-secondary">
          Our services
        </p>
        <h2 className="mt-4 font-sans text-[clamp(2rem,4vw,3rem)] font-semibold heading-tight text-ink-primary">
          What We Build
        </h2>

        <ul className="mt-16 divide-y divide-line">
          {services.map((s) => {
            const isOpen = open === s.n
            return (
              <li key={s.n} className="service-row opacity-0">
                <button
                  type="button"
                  className="group relative w-full border-b border-line text-left transition-colors duration-200 hover:bg-subtle focus-visible:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
                  onClick={() => setOpen(isOpen ? null : s.n)}
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-4 py-6 md:gap-8 md:py-8">
                    <span className="font-mono text-sm text-ink-secondary transition-colors duration-200 group-hover:text-accent md:pt-1">
                      {s.n}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                        <h3 className="min-w-0 flex-1 font-sans text-[clamp(1.25rem,2.5vw,1.75rem)] font-semibold text-ink-primary transition-transform duration-200 group-hover:translate-x-2">
                          {s.title}
                        </h3>
                      </div>
                      <div
                        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out ${
                          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                        } md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr]`}
                      >
                        <div className="min-h-0">
                          <p className="max-w-2xl pt-4 text-ink-secondary opacity-90 md:pl-7">
                            {s.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
