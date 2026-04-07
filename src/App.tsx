import { useEffect, useState } from 'react'
import { LenisProvider } from './context/LenisProvider'
import { useLenis } from './hooks/useLenis'
import { About } from './components/About'
import { Blog } from './components/Blog'
import { Contact } from './components/Contact'
import { CustomCursor } from './components/CustomCursor'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Process } from './components/Process'
import { Services } from './components/Services'
import { TechStack } from './components/TechStack'
import { ValueProp } from './components/ValueProp'
import { Work } from './components/Work'

function ScrollProgress() {
  const lenis = useLenis()
  const [p, setP] = useState(0)

  useEffect(() => {
    const updateFromLenis = (instance: NonNullable<typeof lenis>) => {
      const max = instance.limit || 1
      setP(Math.min(1, Math.max(0, instance.scroll / max)))
    }

    if (lenis) {
      const handler = () => updateFromLenis(lenis)
      lenis.on('scroll', handler)
      handler()
      return () => lenis.off('scroll', handler)
    }

    const onWin = () => {
      const el = document.documentElement
      const max = el.scrollHeight - el.clientHeight
      const prog = max > 0 ? el.scrollTop / max : 0
      setP(prog)
    }
    onWin()
    window.addEventListener('scroll', onWin, { passive: true })
    return () => window.removeEventListener('scroll', onWin)
  }, [lenis])

  return (
    <div
      className="fixed left-0 top-0 z-[60] h-0.5 w-full bg-line/80"
      role="progressbar"
      aria-valuenow={Math.round(p * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full origin-left bg-ink-primary"
        style={{
          transform: `scaleX(${p})`,
          transition: 'transform 0.05s linear',
        }}
      />
    </div>
  )
}

function Home() {
  const [fontsReady, setFontsReady] = useState(false)

  useEffect(() => {
    void document.fonts.ready.then(() => setFontsReady(true))
  }, [])

  return (
    <>
      <div
        className={`min-h-screen bg-canvas transition-opacity duration-700 ease-out ${
          fontsReady ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <Work />
          <Services />
          <About />
          <ValueProp />
          <Process />
          <TechStack />
          <Blog />
          <Contact />
        </main>
        <Footer />
      </div>
      <CustomCursor />
    </>
  )
}

export default function App() {
  return (
    <LenisProvider>
      <Home />
    </LenisProvider>
  )
}
