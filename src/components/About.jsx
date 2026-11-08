import SectionTitle from './SectionTitle.jsx'
import { about, softSkills, interests, languages } from '../data/profile.js'

export default function About() {
  return (
    <section id="qui-suis-je" className="section">
      <SectionTitle>Qui suis-je ?</SectionTitle>
      <div className="about-grid">
        <div className="card about-text">
          {about.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div className="card about-facts">
          <h3>Qualités</h3>
          <ul className="chips">
            {softSkills.map(s => <li key={s}>{s}</li>)}
          </ul>
          <h3>Langues</h3>
          <p>{languages.map(l => `${l.name} : ${l.level}`).join(' · ')}</p>
          <h3>Centres d'intérêt</h3>
          <p>{interests.join(' · ')}</p>
        </div>
      </div>
    </section>
  )
}
