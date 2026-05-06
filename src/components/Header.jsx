import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

const navItems = [
  ['home', '#home'],
  ['projects', '#projects'],
  ['skills', '#skills'],
  ['experience', '#experience'],
]

const languages = ['es', 'en', 'it']

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.4 2.5 3.6 5.5 3.6 9S14.4 18.5 12 21c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3Z" />
    </svg>
  )
}

export default function Header() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [active, setActive] = useState('home')
  const pendingSection = useRef(null)
  const timeoutRef = useRef(null)

  useEffect(() => {
    const resolveSection = () => {
      const probe = window.scrollY + window.innerHeight * 0.38
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24
      let next = nearBottom ? 'contact' : 'home'

      if (!nearBottom) {
        navItems.forEach(([key]) => {
          const section = document.getElementById(key)
          if (section && section.offsetTop <= probe) next = key
        })
      }

      if (pendingSection.current === next) return
      pendingSection.current = next
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = window.setTimeout(() => setActive(next), 130)
    }

    resolveSection()
    window.addEventListener('scroll', resolveSection, { passive: true })
    window.addEventListener('resize', resolveSection)

    return () => {
      window.clearTimeout(timeoutRef.current)
      window.removeEventListener('scroll', resolveSection)
      window.removeEventListener('resize', resolveSection)
    }
  }, [])

  const changeLanguage = (language) => {
    i18n.changeLanguage(language)
    document.documentElement.lang = language
    setLangOpen(false)
    setOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-ink/72 backdrop-blur-xl">
      <nav className="relative mx-auto flex h-[70px] w-full max-w-[1400px] items-center justify-between px-6 sm:px-10">
        {/* Logo: Gino Fina */}
        <a href="#home" className="focus-ring rounded-full font-display text-lg font-bold tracking-tight text-white">
          Gino Fina
        </a>

        {/* Nav links (desktop) */}
        <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-8 lg:flex">
          {navItems.map(([key, href]) => (
            <a key={key} href={href} className={`focus-ring relative py-6 text-sm font-bold transition ${active === key ? 'text-white' : 'text-muted hover:text-white'}`}>
              {t(`nav.${key}`)}
              <span className={`absolute bottom-4 left-0 h-0.5 rounded-full bg-accent transition-all duration-300 ${active === key ? 'w-full opacity-100' : 'w-0 opacity-0'}`} />
            </a>
          ))}
        </div>

        {/* Right side: language selector + Contact button */}
        <div className="hidden items-center gap-3 lg:flex">
          {/* Language dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((value) => !value)}
              className="focus-ring flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-2.5 text-sm font-bold uppercase tracking-wider text-mist shadow-soft transition hover:border-accent/60"
              aria-expanded={langOpen}
            >
              <GlobeIcon />
              {i18n.language}
              <span className={`text-xs transition ${langOpen ? 'rotate-180' : ''}`}>⌃</span>
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-2 w-28 overflow-hidden rounded-2xl border border-white/10 bg-panel/95 p-2 shadow-soft backdrop-blur-xl">
                {languages.map((language) => (
                  <button
                    key={language}
                    type="button"
                    onClick={() => changeLanguage(language)}
                    className={`block w-full rounded-xl px-4 py-3 text-left text-base font-bold uppercase transition ${i18n.language === language ? 'bg-accent/12 text-accent' : 'text-mist hover:bg-white/5 hover:text-white'}`}
                  >
                    {language}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Contact pill button */}
          <a
            href="#contact"
            className="focus-ring rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-violet"
          >
            {t('nav.contact')}
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="focus-ring rounded-full border border-white/10 px-4 py-2 text-sm font-bold text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          Menu
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="section-shell pb-5 lg:hidden">
          <div className="card grid gap-2 p-3">
            {navItems.map(([key, href]) => (
              <a key={key} href={href} onClick={() => setOpen(false)} className={`rounded-2xl px-4 py-3 text-sm font-semibold ${active === key ? 'bg-accent/15 text-white' : 'text-muted hover:bg-white/10 hover:text-white'}`}>
                {t(`nav.${key}`)}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-2xl bg-accent/15 px-4 py-3 text-sm font-bold text-accent"
            >
              {t('nav.contact')}
            </a>
            <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
              {languages.map((language) => (
                <button
                  key={language}
                  type="button"
                  onClick={() => changeLanguage(language)}
                  className={`rounded-2xl border px-3 py-2 text-xs font-bold uppercase tracking-[0.22em] ${i18n.language === language ? 'border-accent bg-accent text-white' : 'border-white/10 text-muted'
                    }`}
                >
                  {language}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
