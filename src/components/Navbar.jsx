import { useEffect, useState } from 'react'
import { FiMenu, FiX, FiSun, FiMoon, FiDownload } from 'react-icons/fi'
import { profile } from '../data/profile.js'

export default function Navbar({ sections, theme, onToggleTheme }) {
  const [active, setActive] = useState(sections[0].id)
  const [open, setOpen] = useState(false)

  // Met en surbrillance la section visible à l'écran
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [sections])

  return (
    <header className="navbar">
      <a href="#accueil" className="logo" aria-label="Retour à l'accueil">
        {profile.initials}
      </a>

      <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Navigation principale">
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? 'active' : ''}
            aria-current={active === id ? 'true' : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
        <a href={profile.cvFile} download className="nav-cv" onClick={() => setOpen(false)}>
          <FiDownload aria-hidden="true" /> CV
        </a>
      </nav>

      <div className="nav-actions">
        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre'}
        >
          {theme === 'dark' ? <FiSun /> : <FiMoon />}
        </button>
        <button
          className="burger"
          onClick={() => setOpen(o => !o)}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  )
}
