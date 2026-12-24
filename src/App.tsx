import { content, links, type Content, type Lang, type Project } from './content'
import { useActiveSection } from './useActiveSection'

const base = import.meta.env.BASE_URL
const sections = ['about', 'experience', 'skills'] as const

export function App({ lang }: { lang: Lang }) {
  const t = content[lang]
  const active = useActiveSection(sections)
  const labels = {
    about: t.aboutTitle,
    experience: t.workTitle,
    skills: t.skillsTitle,
  }

  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>

      <header className="top">
        <div className="wrap">
          <nav aria-label={t.navLabel}>
            {sections.map((id) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
                {labels[id]}
              </a>
            ))}
          </nav>
          <div className="top-links">
            {links.linkedin && <a href={links.linkedin}>LinkedIn</a>}
            <a href={lang === 'vi' ? `${base}en/` : base} lang={lang === 'vi' ? 'en' : 'vi'}>
              {t.switchLabel}
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        <section id="about" className="hero wrap">
          <div>
            <p className="who">
              <strong>{t.name}</strong>
              <span>{t.jobTitle}</span>
            </p>
            <h1>{t.headline}</h1>
            {t.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <a className="mail" href={`mailto:${links.email}`}>
              {links.email}
            </a>
          </div>
          <img src={`${base}photo.jpg`} width="144" height="144" alt={t.photoAlt} />
        </section>

        <section id="experience" className="wrap">
          <h2>{t.workTitle}</h2>
          <p className="note">{t.workNote}</p>
          <ProjectList title={t.aiTitle} projects={t.aiProjects} text={t} />
          <ProjectList title={t.webTitle} projects={t.webProjects} text={t} />
        </section>

        <section id="skills" className="skills wrap">
          <h2>{t.skillsTitle}</h2>
          <dl>
            {t.skills.map(([group, items]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
          <p className="education">{t.education}</p>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <a className="mail" href={`mailto:${links.email}`}>
            {links.email}
          </a>
          <p className="source">
            <a href={links.source}>{t.sourceLabel}</a>
          </p>
        </div>
      </footer>
    </>
  )
}

function Tags({ tech }: { tech: string }) {
  return (
    <ul className="tags">
      {tech.split(', ').map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function ProjectList({ title, projects, text }: { title: string; projects: Project[]; text: Content }) {
  return (
    <>
      <h3 className="group-title">{title}</h3>
      {projects.map((project) => (
        <article className="project" key={project.name}>
          <div>
            <h4>{project.name}</h4>
            <p className="project-client">{project.client}</p>
            <p className="project-client">{project.years}</p>
          </div>
          <div>
            <p>
              <strong>{text.problemLabel}:</strong> {project.problem}
            </p>
            <p className="done">
              <strong>{text.doneLabel}:</strong>
            </p>
            <ul className="points">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Tags tech={project.tech} />
          </div>
        </article>
      ))}
    </>
  )
}
