import { FiMail, FiDownload } from 'react-icons/fi'
import SectionTitle from './SectionTitle.jsx'
import { profile } from '../data/profile.js'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <SectionTitle>Contact</SectionTitle>
      <div className="card contact-card">
        <p className="contact-lead">{profile.availability}</p>
        <p>Une question, une proposition ? Écrivez-moi, je réponds rapidement.</p>
        <div className="hero-buttons">
          <a href={`mailto:${profile.email}`} className="btn btn-primary"><FiMail /> {profile.email}</a>
          <a href={profile.cvFile} download className="btn btn-ghost"><FiDownload /> Télécharger mon CV</a>
        </div>
      </div>
    </section>
  )
}
