import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useLenis } from '../hooks/useLenis'

const links = [
  { label: 'Home', href: '#top' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const lenis = useLenis()
  const overlayRef = useRef<HTMLDivElement>(null)
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!open || !overlayRef.current || reduced.matches) return

    gsap.fromTo(
      linkRefs.current.filter(Boolean),
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.1,
        ease: 'power3.out',
      },
    )
  }, [open])

  const scrollTo = (hash: string) => {
    const id = hash.replace('#', '')
    const el = document.getElementById(id)
    if (lenis && el) {
      lenis.scrollTo(el, { offset: -80 })
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
    setOpen(false)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-line bg-nav transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_2px_16px_rgba(0,0,0,0.06)]' : ''
        }`}
      >
        <nav
          className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-[clamp(24px,4vw,64px)]"
          aria-label="Primary"
        >
          <a
            href="#top"
            className="font-sans text-lg font-bold tracking-tight text-ink-primary heading-tight"
            onClick={(e) => {
              e.preventDefault()
              scrollTo('#top')
            }}
          >
            DigiMunk
          </a>

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="nav-link-underline font-sans text-[15px] text-ink-secondary transition-colors duration-200 hover:text-ink-primary"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo(l.href)
                  }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center md:flex">
            <a
              href="#contact"
              className="rounded-full bg-cta-bg px-7 py-2.5 font-sans text-sm font-semibold text-cta-text transition-colors duration-200 hover:bg-accent hover:text-white"
              onClick={(e) => {
                e.preventDefault()
                scrollTo('#contact')
              }}
            >
              Hire Us
            </a>
          </div>

          <button
            type="button"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded border border-line md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span
              className={`block h-0.5 w-5 bg-ink-primary transition-transform duration-200 ${
                open ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-ink-primary transition-opacity duration-200 ${
                open ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-ink-primary transition-transform duration-200 ${
                open ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </button>
        </nav>
      </header>

      <div
        ref={overlayRef}
        className={`fixed inset-0 z-40 flex flex-col bg-canvas transition-opacity duration-300 md:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="flex flex-1 flex-col justify-center gap-6 px-8 pt-24">
          {links.map((l, i) => (
            <a
              key={l.href}
              ref={(el) => {
                linkRefs.current[i] = el
              }}
              href={l.href}
              className="font-sans text-3xl font-semibold text-ink-primary heading-tight"
              onClick={(e) => {
                e.preventDefault()
                scrollTo(l.href)
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-4 inline-flex w-fit rounded-full bg-cta-bg px-6 py-3 font-sans font-semibold text-cta-text transition-colors hover:bg-accent hover:text-white"
            onClick={(e) => {
              e.preventDefault()
              scrollTo('#contact')
            }}
          >
            Hire Us
          </a>
        </div>
      </div>
    </>
  )
}
