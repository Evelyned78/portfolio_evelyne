import { SiHtml5, SiCss, SiJavascript, SiReact, SiNodedotjs, SiGit, SiFigma } from 'react-icons/si'
import { FaFileWord } from 'react-icons/fa'
import SectionTitle from './SectionTitle.jsx'
import { skills } from '../data/profile.js'

// Pour ajouter une compétence : importez son icône et ajoutez-la ici
const ICONS = {
  html: { Icon: SiHtml5, color: '#E34F26' },
  css: { Icon: SiCss, color: '#663399' },
  js: { Icon: SiJavascript, color: '#E8C900' },
  react: { Icon: SiReact, color: '#149ECA' },
  node: { Icon: SiNodedotjs, color: '#5FA04E' },
  git: { Icon: SiGit, color: '#F05032' },
  figma: { Icon: SiFigma, color: '#A259FF' },
  office: { Icon: FaFileWord, color: '#2B579A' },
}

export default function Skills() {
  return (
    <section id="competences" className="section">
      <SectionTitle>Compétences</SectionTitle>
      <div className="grid-3">
        {skills.map(group => (
          <div className="card" key={group.category}>
            <h3 className="card-title">{group.category}</h3>
            <ul className="skill-list">
              {group.items.map(({ name, icon }) => {
                const { Icon, color } = ICONS[icon] ?? {}
                return (
                  <li key={name} className="skill">
                    <span className="skill-icon" style={{ '--c': color }}>
                      {Icon && <Icon aria-hidden="true" />}
                    </span>
                    <span>{name}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
