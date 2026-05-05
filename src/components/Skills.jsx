import { useTranslation } from 'react-i18next'
import { languages, skillCategories } from '../data/portfolio.js'

function SoftIcon({ name }) {
  const paths = {
    teams: <><path d="M7 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.5 19c.7-3 2.6-5 5.5-5s4.8 2 5.5 5M12.5 15c.9-.7 2-1 3.3-1 2.6 0 4.2 1.7 4.7 4.5" /></>,
    spark: <><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z" /><path d="m18 16 .8 2.2L21 19l-2.2.8L18 22l-.8-2.2L15 19l2.2-.8L18 16Z" /></>,
    target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></>,
    chart: <><path d="M4 19V5M4 19h16" /><path d="M8 16v-5M12 16V8M16 16v-8" /></>,
  }

  return <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

export default function Skills() {
  const { t } = useTranslation()
  const softItems = t('skills.softItems', { returnObjects: true })

  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="section-shell">
        <div className="mb-12 max-w-4xl">
          <p className="kicker mb-4">{t('skills.kicker')}</p>
          <h2 className="font-display text-4xl font-bold tracking-[-0.05em] text-white sm:text-6xl">{t('skills.title')}</h2>
        </div>

        <div className="card p-6 sm:p-8">
          <h3 className="mb-7 font-display text-2xl font-bold text-white">{t('skills.hard')}</h3>
          <div className="grid gap-5 md:grid-cols-2">
            {skillCategories.map((category) => (
              <article key={category.key} className="rounded-3xl border border-white/10 bg-white/[0.025] p-5">
                <h4 className="mb-4 font-mono text-sm font-bold uppercase tracking-[0.2em] text-accent">{t(`skills.categories.${category.key}`)}</h4>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span key={skill} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm font-semibold text-mist">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-9">
          <h3 className="mb-5 font-display text-2xl font-bold text-white">{t('skills.soft')}</h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {softItems.map((item) => (
              <article key={item.title} className="group rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-1 hover:border-accent/50 hover:bg-accent/10">
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-accent/15 text-accent transition group-hover:bg-accent group-hover:text-white">
                  <SoftIcon name={item.icon} />
                </div>
                <h4 className="font-display text-lg font-bold text-white">{item.title}</h4>
                <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-[1.35rem] border border-white/10 bg-white/[0.025] p-6 sm:p-8">
          <h3 className="mb-7 font-display text-2xl font-bold text-white">{t('skills.languages')}</h3>
          <div className="grid gap-7 sm:grid-cols-3">
            {languages.map((language) => (
              <div key={language.key}>
                <p className="font-display text-xl font-bold text-white">{t(`skills.languageNames.${language.key}`)}</p>
                <p className="mt-1 text-base text-muted">{t(`skills.languageLevels.${language.key}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
