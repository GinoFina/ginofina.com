import { useTranslation } from 'react-i18next'
import { credentials, profile } from '../data/portfolio.js'

function Icon({ name }) {
  const paths = {
    linkedin: <path d="M6.5 9.5V18M6.5 6.25v.05M10 18v-8.5M10 12.7c.6-2.2 5.5-2.4 5.5 1.4V18M4 3h16v18H4z" />,
    whatsapp: <><path d="M4.8 19.2 6 15.7a7.2 7.2 0 1 1 2.7 2.6l-3.9.9Z" /><path d="M9.3 8.7c.2 3 2.3 5.1 5.3 6 .9.3 1.4-.7 1.6-1.1" /></>,
    github: <><path d="M12 2.8a9.2 9.2 0 0 0-2.9 17.9c.46.08.62-.2.62-.44v-1.55c-2.54.55-3.08-1.08-3.08-1.08-.42-1.08-1.03-1.36-1.03-1.36-.84-.58.07-.57.07-.57.93.07 1.42.96 1.42.96.83 1.42 2.18 1.01 2.71.77.08-.6.32-1.01.59-1.24-2.03-.23-4.17-1.02-4.17-4.52 0-1 .36-1.82.95-2.46-.1-.23-.41-1.16.09-2.43 0 0 .78-.25 2.54.94a8.8 8.8 0 0 1 4.62 0c1.76-1.19 2.53-.94 2.53-.94.51 1.27.19 2.2.1 2.43.6.64.95 1.46.95 2.46 0 3.52-2.14 4.28-4.18 4.51.33.29.63.85.63 1.72v2.55c0 .24.16.52.63.43A9.2 9.2 0 0 0 12 2.8Z" /></>,
    mail: <><path d="M4 6h16v12H4z" /><path d="m4 7 8 6 8-6" /></>,
    telegram: <><path d="M21 4 3 11.2l7 2.1L17 8l-5.2 6.4.2 5.1 3.2-3.4 4.1 3.1L21 4Z" /></>,
  }

  return <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

export default function About() {
  const { t, i18n } = useTranslation()
  const cv = i18n.language === 'en' ? profile.cvEn : profile.cvEs
  const contactLinks = [
    { name: 'linkedin', href: profile.linkedin, label: 'LinkedIn' },
    { name: 'whatsapp', href: `https://wa.me/${profile.phone.replace('+', '')}`, label: 'WhatsApp' },
    { name: 'github', href: profile.github, label: 'GitHub' },
    { name: 'mail', href: `mailto:${profile.email}`, label: 'Email' },
    { name: 'telegram', href: profile.telegram, label: 'Telegram' },
  ]

  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="section-shell">
        <div className="mx-auto max-w-4xl text-center">
          <p className="kicker mb-4">{t('about.kicker')}</p>
          <h2 className="font-display text-4xl font-bold tracking-[-0.05em] text-white sm:text-5xl">{t('about.title')}</h2>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="mx-auto w-full max-w-sm">
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-accent/12 blur-3xl" />
              <div className="card relative overflow-hidden p-2">
                <img src={profile.photo} alt="Retrato profesional de Gino Fina" className="aspect-square w-full rounded-[1.15rem] object-cover" />
              </div>
            </div>
          </div>

          <div>
            <p className="text-base leading-8 text-muted sm:text-lg">{t('about.body')}</p>
            <div className="mt-8 flex flex-wrap gap-5">
              {contactLinks.map((item) => (
                <a key={item.name} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={item.label} className="focus-ring grid h-16 w-16 place-items-center rounded-lg bg-white text-ink transition hover:-translate-y-1 hover:bg-accent hover:text-white">
                  <Icon name={item.name} />
                </a>
              ))}
            </div>
            <a href={cv} download className="focus-ring mt-7 inline-flex min-w-64 justify-center rounded-full border-2 border-white px-10 py-4 font-mono text-lg font-bold tracking-[0.25em] text-white transition hover:border-accent hover:bg-accent hover:text-white">
              {t('common.downloadCv')}
            </a>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="mb-5 text-center font-mono text-sm font-extrabold uppercase tracking-[0.3em] text-muted">{t('about.credentials')}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {credentials.map((credential) => (
              <a key={credential.name} href={credential.file} target="_blank" rel="noreferrer" className="rounded-3xl border border-white/10 bg-white/[0.035] p-4 transition hover:-translate-y-1 hover:border-accent/50">
                <div className="flex items-center gap-4">
                  <img src={credential.logo} alt="" className="h-12 w-12 rounded-2xl bg-white object-contain p-2" />
                  <div>
                    <p className="font-bold text-white">{credential.name}</p>
                    <p className="text-sm text-muted">{credential.detail}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
