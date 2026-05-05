import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
      <path d="m22 2-7 20-4-9-9-4 20-7Z" />
      <path d="M22 2 11 13" />
    </svg>
  )
}

export default function Hero() {
  const { t } = useTranslation()
  const [hideCue, setHideCue] = useState(false)

  useEffect(() => {
    const handleScroll = () => setHideCue(window.scrollY > 80)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="home" className="relative flex min-h-screen items-center pt-20">
      <div className="absolute left-1/2 top-32 h-80 w-80 -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
      <div className="section-shell relative grid gap-10 py-24 text-center">
        <div className="mx-auto max-w-5xl">
          <p className="kicker mb-9">{t('hero.kicker')}</p>
          <h1 className="mx-auto max-w-6xl font-display text-5xl font-bold leading-[0.95] tracking-[-0.07em] text-white sm:text-7xl lg:text-8xl">
            <span className="bg-gradient-to-r from-accent via-[#9a7cff] to-white bg-clip-text text-transparent">{t('hero.title').split(',')[0]}</span>
            <span>, </span>
            <span>{t('hero.title').split(',').slice(1).join(',').trim()}</span>
          </h1>
          <p className="mx-auto mt-9 max-w-4xl font-mono text-base leading-8 tracking-[0.08em] text-muted sm:text-xl">
            {t('hero.body')}
          </p>
          <p className="mx-auto mt-8 max-w-3xl text-xl font-medium leading-9 text-mist/80 sm:text-2xl">
            {t('hero.subtitle')}
          </p>
          <div className="mt-12 flex justify-center">
            <a href="#contact" className="focus-ring group inline-flex items-center gap-3 rounded-xl bg-accent px-8 py-4 text-base font-extrabold text-white shadow-glow transition hover:-translate-y-1 hover:bg-[#9a7cff]">
              <SendIcon />
              {t('hero.cta')}
            </a>
          </div>
        </div>
      </div>

      <a href="#projects" className={`scroll-cue absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.38em] text-muted ${hideCue ? 'is-hidden' : ''}`}>
        {t('hero.scroll')}
        <span className="text-2xl leading-none text-muted">⌄</span>
      </a>
    </section>
  )
}
