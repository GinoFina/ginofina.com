import { useTranslation } from 'react-i18next'
import { experience, credentials } from '../data/portfolio.js'

function ExperienceCard({ item }) {
  const { t } = useTranslation()
  const isDf = item.company === 'DF-Agency'
  const bullets = Array.from({ length: item.bulletsCount }, (_, i) =>
    t(`${item.bulletsKey}.${i}`)
  )

  return (
    <article className="card p-6 sm:p-8">
      <div className="mb-6 flex items-start justify-between gap-5">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-accent">{t(item.periodKey)}</p>
          <h4 className="mt-3 font-display text-2xl font-bold text-white">{t(item.roleKey)}</h4>
          <p className="mt-1 font-semibold text-muted">{item.company}</p>
        </div>
        <div className={`grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/10 ${isDf ? 'bg-black' : 'bg-white'}`}>
          <img
            src={item.logo}
            alt=""
            className={isDf ? 'h-10 w-10 object-contain' : 'h-11 w-11 object-contain'}
          />
        </div>
      </div>
      <ul className="space-y-3 text-muted">
        {bullets.map((bullet, i) => (
          <li key={i} className="flex gap-3 leading-7">
            <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function Experience() {
  const { t } = useTranslation()
  const work = experience.filter((item) => item.type === 'work')
  const education = experience.filter((item) => item.type === 'education')

  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="section-shell">
        <div className="mb-12 max-w-4xl">
          <p className="kicker mb-4">{t('experience.kicker')}</p>
          <h2 className="font-display text-4xl font-bold tracking-[-0.05em] text-white sm:text-6xl">{t('experience.title')}</h2>
          <p className="mt-5 text-lg leading-8 text-muted">{t('experience.intro')}</p>
        </div>

        <div className="grid gap-10">
          {/* Work — single column stacked */}
          <div>
            <h3 className="mb-5 font-display text-2xl font-bold text-white">{t('experience.work')}</h3>
            <div className="grid gap-5">
              {work.map((item) => <ExperienceCard key={`${item.company}-${item.periodKey}`} item={item} />)}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="mb-5 font-display text-2xl font-bold text-white">{t('experience.education')}</h3>
            <div className="grid gap-5">
              {education.map((item) => <ExperienceCard key={`${item.company}-${item.periodKey}`} item={item} />)}
            </div>
          </div>

          {/* Credentials */}
          <div>
            <h3 className="mb-5 font-mono text-sm font-extrabold uppercase tracking-[0.3em] text-muted">{t('about.credentials')}</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {credentials.map((credential) => (
                <a
                  key={credential.name}
                  href={credential.file}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-3xl border border-white/10 bg-white/[0.035] p-4 transition hover:-translate-y-1 hover:border-accent/50"
                >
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
      </div>
    </section>
  )
}
