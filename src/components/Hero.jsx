import { useEffect, useState } from 'react'
import { FaLinkedinIn, FaGithub } from 'react-icons/fa'
import { FiMail, FiMapPin } from 'react-icons/fi'
import { profile, socials } from '../data/profile.js'

// Effet « machine à écrire » qui fait défiler les rôles
function useTyping(words, speed = 70, pause = 1600) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(words[0])
      return
    }
    const word = words[index % words.length]
    let delay = deleting ? speed / 2 : speed
    if (!deleting && text === word) delay = pause
    const timer = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true)
      else if (deleting && text === '') {
        setDeleting(false)
        setIndex(i => i + 1)
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)))
      }
    }, delay)
    return () => clearTimeout(timer)
  }, [text, deleting, index, words, speed, pause])

  return text
}

export default function Hero() {
  const typed = useTyping(profile.typedRoles)

  const links = [
    socials.linkedin && { href: socials.linkedin, label: 'LinkedIn', icon: <FaLinkedinIn /> },
    socials.github && { href: socials.github, label: 'GitHub', icon: <FaGithub /> },
    { href: `mailto:${profile.email}`, label: 'Email', icon: <FiMail /> },
  ].filter(Boolean)

  return (
    <section id="accueil" className="hero section">
      <div className="hero-grid">
        <div className="card hero-main">
          <p className="eyebrow"><span className="dot" aria-hidden="true" /><span>{profile.tagline}</span></p>
          <h1 className="hero-name">{profile.firstName} {profile.lastName}</h1>
          <p className="hero-role" aria-label={profile.title}>
            <span aria-hidden="true">Je suis {typed}</span>
            <span className="caret" aria-hidden="true" />
          </p>
          <div className="hero-buttons">
            <a href="#projets" className="btn btn-primary">Voir mes projets</a>
            <a href="#qui-suis-je" className="btn btn-ghost">À propos</a>
          </div>
        </div>

        <div className="hero-side">
          <div className="card id-card">
            <span className="id-initials">{profile.initials}</span>
            <span className="id-name">{profile.firstName} {profile.lastName}</span>
            <span className="id-location"><FiMapPin aria-hidden="true" /> {profile.location}</span>
          </div>
          <div className="card find-me">
            <p className="eyebrow">Me retrouver</p>
            <ul className="socials">
              {links.map(l => (
                <li key={l.label}>
                  <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={l.label} title={l.label}>
                    {l.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
