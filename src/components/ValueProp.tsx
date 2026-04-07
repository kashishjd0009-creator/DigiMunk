import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '../hooks/useGSAP'

gsap.registerPlugin(ScrollTrigger)

export function ValueProp() {
  const scope = useGSAP((root) => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) {
      gsap.set(root.querySelectorAll('.reveal-vp'), { opacity: 1, y: 0 })
      const num = root.querySelector('.stat-num')
      if (num) num.textContent = '100%'
      return
    }

    const stat = root.querySelector('.stat-num')
    const obj = { val: 0 }
    if (stat) {
      gsap.to(obj, {
        val: 100,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: root.querySelector('.stat-block'),
          start: 'top 75%',
          once: true,
        },
        onUpdate: () => {
          stat.textContent = `${Math.round(obj.val)}%`
        },
      })
    }

    gsap.fromTo(
      root.querySelectorAll('.reveal-vp'),
      { y: 40, opacity: 0 },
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
    <section ref={scope} className="border-t border-line bg-canvas px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2 lg:gap-20">
        <blockquote className="reveal-vp font-display text-[clamp(36px,4vw,52px)] italic leading-tight text-ink-primary">
          We don&apos;t just write code. We solve the right problem.
        </blockquote>

        <div className="stat-block space-y-10">
          <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1 lg:gap-8">
            <div className="reveal-vp rounded border border-line bg-surface p-6 transition-shadow duration-200 hover:shadow-[0_0_0_1px_rgba(42,96,65,0.25)]">
              <p className="font-sans text-[64px] font-bold leading-none text-accent md:text-[64px]">
                <span className="stat-num">0%</span>
              </p>
              <p className="mt-2 font-sans text-sm text-ink-secondary">
                Client satisfaction rate
              </p>
            </div>
            <div className="reveal-vp rounded border border-line bg-surface p-6 transition-shadow duration-200 hover:shadow-[0_0_0_1px_rgba(42,96,65,0.25)]">
              <p className="font-sans text-[64px] font-bold leading-none text-accent md:text-[64px]">
                2×
              </p>
              <p className="mt-2 font-sans text-sm text-ink-secondary">
                Faster than agency average
              </p>
            </div>
            <div className="reveal-vp rounded border border-line bg-surface p-6 transition-shadow duration-200 hover:shadow-[0_0_0_1px_rgba(42,96,65,0.25)]">
              <p className="font-sans text-[64px] font-bold leading-none text-accent md:text-[64px]">
                ∞
              </p>
              <p className="mt-2 font-sans text-sm text-ink-secondary">
                Problems we love solving
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
