export function Footer() {
  return (
    <footer className="border-t border-line bg-surface px-[clamp(24px,4vw,48px)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-12">
          <span className="font-sans text-lg font-bold text-ink-primary">
            DigiMunk
          </span>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-6 font-sans text-[13px] text-ink-secondary">
              <li>
                <a
                  href="#work"
                  className="transition-colors duration-200 hover:text-ink-primary"
                >
                  Work
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="transition-colors duration-200 hover:text-ink-primary"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="transition-colors duration-200 hover:text-ink-primary"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#blog"
                  className="transition-colors duration-200 hover:text-ink-primary"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="transition-colors duration-200 hover:text-ink-primary"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-6xl flex-col gap-2 border-t border-line pt-8 font-sans text-[13px] text-ink-secondary md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} DigiMunk. All rights reserved.</p>
        <p>Made with care in Dehradun, India</p>
      </div>
    </footer>
  )
}
