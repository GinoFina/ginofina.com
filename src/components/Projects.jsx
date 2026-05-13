import { useTranslation } from 'react-i18next'
import { projects } from '../data/portfolio.js'

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  )
}

export default function Projects() {
  const { t } = useTranslation()

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="section-shell">
        <div className="mb-12 max-w-5xl">
          <p className="kicker mb-4">{t('projects.kicker')}</p>
          <h2 className="font-display text-4xl font-bold tracking-[-0.055em] text-white sm:text-6xl">{t('projects.title')}</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">{t('projects.intro')}</p>
        </div>

        <div className="grid gap-8">
          {projects.map((project) => (
            <article key={project.title} className="card overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-accent/50">
              <div className="grid lg:grid-cols-[1fr_0.96fr]">
                <a href={project.url} target="_blank" rel="noreferrer" className="focus-ring group relative block min-h-[270px] overflow-hidden bg-black/40 lg:min-h-[360px]">
                  <img src={project.image} alt={`Screenshot de ${project.title}`} className="h-full w-full object-cover object-top opacity-80 transition duration-700 group-hover:scale-[1.035] group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-r from-ink/20 via-transparent to-panel/70" />
                </a>

                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                  <h3 className="font-display text-3xl font-bold tracking-[-0.04em] text-white">{project.title}</h3>
                  <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{t(project.descriptionKey)}</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 font-mono text-sm text-mist">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a href={project.url} target="_blank" rel="noreferrer" className="focus-ring mt-9 inline-flex w-fit items-center gap-3 rounded-xl bg-accent px-7 py-4 text-base font-extrabold text-white shadow-glow transition hover:-translate-y-1 hover:bg-[#9a7cff]">
                    <ArrowIcon />
                    {t('common.openProject')}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
