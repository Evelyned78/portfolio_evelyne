import { FiExternalLink, FiGithub } from 'react-icons/fi'
import SectionTitle from './SectionTitle.jsx'
import { projects } from '../data/profile.js'

export default function Projects() {
  return (
    <section id="projets" className="section">
      <SectionTitle>Projets</SectionTitle>
      <div className="grid-3">
        {projects.map((p, i) => (
          <article className="card project" key={p.title}>
            <div className="project-cover" aria-hidden="true">
              {p.image
                ? <img src={p.image} alt="" />
                : <span>{String(i + 1).padStart(2, '0')}</span>}
            </div>
            <h3 className="card-title">{p.title}</h3>
            <p>{p.description}</p>
            <ul className="tags">
              {p.tags.map(t => <li key={t}>{t}</li>)}
            </ul>
            {(p.demo || p.code) && (
              <div className="project-links">
                {p.demo && <a href={p.demo} target="_blank" rel="noreferrer"><FiExternalLink /> Voir le site</a>}
                {p.code && <a href={p.code} target="_blank" rel="noreferrer"><FiGithub /> Code</a>}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
