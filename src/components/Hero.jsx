import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { profile } from '../data/portfolio.js'

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  )
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  )
}

const rolesByLang = {
  es: ['Ingeniero en Sistemas', 'Desarrollador de Software', 'Analista de Datos'],
  en: ['Systems Engineer', 'Software Developer', 'Data Analyst'],
  it: ['Ingegnere dei Sistemi', 'Sviluppatore Software', 'Analista di Dati'],
}

export default function Hero() {
  const { t, i18n } = useTranslation()
  const [roleIndex, setRoleIndex] = useState(0)
  const [visible, setVisible] = useState(true)
  const [hideCue, setHideCue] = useState(false)

  const lang = i18n.language in rolesByLang ? i18n.language : 'es'
  const roles = rolesByLang[lang]
  const cv = i18n.language === 'es' ? profile.cvEs : profile.cvEn

  const contactLinks = [
    { icon: <LinkedInIcon />, href: profile.linkedin, label: 'LinkedIn' },
    { icon: <WhatsAppIcon />, href: `https://wa.me/${profile.phone.replace('+', '')}`, label: 'WhatsApp' },
    { icon: <GitHubIcon />, href: profile.github, label: 'GitHub' },
    { icon: <MailIcon />, href: `mailto:${profile.email}`, label: 'Email' },
    { icon: <TelegramIcon />, href: profile.telegram, label: 'Telegram' },
  ]

  useEffect(() => {
    setRoleIndex(0)
    setVisible(true)
  }, [lang])

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % roles.length)
        setVisible(true)
      }, 400)
    }, 2800)
    return () => clearInterval(interval)
  }, [roles.length])

  useEffect(() => {
    const handleScroll = () => setHideCue(window.scrollY > 80)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="home" className="relative flex min-h-screen flex-col items-center justify-center pt-[70px]">
      {/* Glow background */}
      <div className="absolute left-1/2 top-32 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]" />
      <div className="absolute right-1/4 bottom-1/3 h-64 w-64 rounded-full bg-violet/10 blur-[100px]" />

      <div className="section-shell relative w-full py-16">

        {/* Top: Hola soy Gino Fina + animated role — HORIZONTAL */}
        <div className="mb-12 flex flex-wrap items-baseline justify-center gap-x-4 gap-y-2 text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.38em] text-accent">
            {t('hero.kicker')} Gino Fina
          </p>
          <span
            className="font-display text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(8px)',
              transition: 'opacity 0.35s ease, transform 0.35s ease',
            }}
          >
            — {roles[roleIndex]}
          </span>
        </div>

        {/* Main layout: photo + content */}
        <div className="grid items-center gap-10 lg:grid-cols-[300px_1fr]">
          {/* Left: photo */}
          <div className="mx-auto w-full max-w-[240px] lg:max-w-none">
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-accent/15 blur-3xl" />
              <div className="card relative overflow-hidden p-2">
                <img
                  src={profile.photo}
                  alt="Retrato profesional de Gino Fina"
                  className="aspect-square w-full rounded-[1.15rem] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: title, body, social buttons, CV */}
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="font-display text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl xl:text-5xl">
                {t('about.title')}
              </h1>
              <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
                {t('about.body')}
              </p>
            </div>

            {/* Social links */}
            <div className="flex flex-wrap gap-3">
              {contactLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={item.label}
                  className="group flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-muted backdrop-blur transition hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/10 hover:text-white"
                >
                  <span className="transition group-hover:text-accent">{item.icon}</span>
                  <span className="hidden text-xs font-semibold sm:block">{item.label}</span>
                </a>
              ))}
            </div>

            {/* Download CV */}
            <div>
              <a
                href={cv}
                download
                className="inline-flex items-center gap-3 rounded-full border-2 border-white/20 px-8 py-3.5 font-body text-sm font-bold tracking-wide text-white transition hover:border-accent hover:bg-accent hover:text-white"
              >
                <DownloadIcon />
                {t('common.downloadCv')}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#projects"
        className={`scroll-cue absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 ${hideCue ? 'is-hidden' : ''}`}
      >
        <span className="font-body text-[10px] font-semibold uppercase tracking-[0.38em] text-muted">
          {t('hero.scroll')}
        </span>
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-muted" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </a>
    </section>
  )
}
