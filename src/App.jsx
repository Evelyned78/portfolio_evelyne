import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Timeline from './components/Timeline.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import { education, experiences } from './data/profile.js'

export const SECTIONS = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'qui-suis-je', label: 'Qui suis-je ?' },
  { id: 'competences', label: 'Compétences' },
  { id: 'formation', label: 'Formation' },
  { id: 'experiences', label: 'Expériences' },
  { id: 'projets', label: 'Projets' },
  { id: 'contact', label: 'Contact' },
]

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
  } catch { /* stockage indisponible */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* ignore */ }
  }, [theme])

  return (
    <>
      <Navbar
        sections={SECTIONS}
        theme={theme}
        onToggleTheme={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
      />
      <main>
        <Hero />
        <About />
        <Skills />
        <Timeline id="formation" title="Formation" items={education} />
        <Timeline id="experiences" title="Expériences" items={experiences} />
        <Projects />
        <Contact />
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} Evelyne Dramé · Fait avec React
      </footer>
    </>
  )
}
