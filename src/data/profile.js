// ============================================================
//  Toutes les informations du portfolio sont ici.
//  Modifiez ce fichier pour mettre à jour le site.
// ============================================================

export const profile = {
  firstName: 'Evelyne',
  lastName: 'Dramé',
  initials: 'ED',
  title: 'Développeuse front-end',
  tagline: 'Je construis de belles interfaces, fluides et accessibles',
  typedRoles: ['Développeuse front-end', 'Agent web', 'Future développeuse full stack'],
  location: 'Bagnolet (93)',
  email: 'evelyne.drame@gmail.com',
  cvFile: '/CV-Evelyne-Drame.pdf',
  availability: 'Je recherche un stage en développement web front-end.',
}

// Mettez vos vraies adresses ici (laissez '' pour masquer une icône)
export const socials = {
  linkedin: '',
  github: '',
}

export const about = [
  "Après plusieurs années dans le secrétariat et l'assistanat administratif, j'ai choisi de donner un nouveau souffle à mon parcours en me tournant vers le développement web. Ces premières expériences m'ont appris la rigueur, l'organisation et le sens de la communication. Gérer des plannings, préparer des devis, organiser des événements ou accueillir le public m'a habituée à être autonome, à m'adapter et à toujours penser aux personnes à qui je m'adresse.",
  "Aujourd'hui, je mets ces qualités au service du web. J'ai obtenu la certification Développeur web front-end à L'îlot, où je travaille comme agent web. Mon rôle couvre tout le parcours d'un projet : je rédige les cahiers des charges, je conçois les maquettes sur Figma, puis je donne vie aux interfaces en HTML, CSS et JavaScript. J'aime particulièrement ce moment où une idée devient une page claire, belle et agréable à utiliser.",
  "Curieuse et motivée, je poursuis ma formation avec la certification back-end afin de devenir développeuse web full stack. Je recherche un stage où je pourrai mettre mes compétences en pratique, continuer à apprendre au sein d'une équipe et contribuer à des projets qui ont du sens.",
]

// icon : clé de l'icône (voir src/components/Skills.jsx)
export const skills = [
  {
    category: 'Langages',
    items: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'js' },
    ],
  },
  {
    category: 'Frameworks & technologies',
    items: [
      { name: 'React', icon: 'react' },
      { name: 'Node.js', icon: 'node' },
    ],
  },
  {
    category: 'Outils',
    items: [
      { name: 'Figma', icon: 'figma' },
      { name: 'Git', icon: 'git' },
      { name: 'Word, Excel, PowerPoint', icon: 'office' },
    ],
  },
]

export const softSkills = [
  'Qualités rédactionnelles',
  'Organisation',
  'Sens de la communication',
  'Esprit d’équipe',
  'Adaptabilité',
  'Capacité à déléguer',
  'Retouches visuelles (images, logos, maquettes)',
]

export const education = [
  {
    period: 'Depuis juillet 2026',
    title: 'Certification Développeur web back-end',
    school: "L'îlot, Pantin",
    status: 'En cours',
  },
  {
    period: 'Janvier – juillet 2026',
    title: 'Certification Développeur web front-end',
    school: "L'îlot, Pantin",
    status: 'Obtenue',
  },
  {
    period: '2005 – 2007',
    title: 'Bac pro Secrétariat',
    school: 'Lycée Liberté',
  },
  {
    period: '2003 – 2005',
    title: 'BEP Métiers du secrétariat',
    school: 'Lycée Liberté',
  },
]

export const experiences = [
  {
    period: '01/2026 – aujourd’hui',
    title: 'Agent web',
    company: "L'îlot, Pantin",
    contract: 'CDD',
    tasks: [
      'Rédaction de cahiers des charges et création de maquettes sur Figma',
      'Création de sites internet : partie front-end en HTML, CSS et JavaScript',
      'Travail en équipe et suivi des procédures',
    ],
  },
  {
    period: '10/2018 – 08/2020',
    title: 'Secrétaire polyvalente',
    company: 'AFTCOM, Ivry-sur-Seine',
    tasks: [
      "Réalisation et suivi d'activité",
      'Création de devis (logiciel interne)',
      'Gestion des mails',
    ],
  },
  {
    period: '10/2017 – 06/2018',
    title: 'Assistante administrative',
    company: 'La Française des Langues, Bagnolet',
    tasks: [
      'Gestion administrative et organisation des réunions',
      "Organisation d'événements",
      'Accueil physique et téléphonique',
      'Création de documents divers',
    ],
  },
]

// ⚠️ À compléter avec vos vrais projets (image dans /public, liens démo/code)
export const projects = [
  {
    title: 'Rhibelya',
    description: "Site vitrine d'une marque de cosmétiques à l'hibiscus : charte graphique et maquette sur Figma, puis intégration HTML/CSS avec une navigation e-commerce et un design responsive.",
    tags: ['Figma', 'HTML', 'CSS', 'Responsive'],
    image: '/rhibelya.jpg',
    demo: '',
    code: '',
  },
  {
    title: 'Portfolio',
    description: 'Portfolio de développeuse front-end réalisé avec React : personnalisable et dynamique, thème clair/sombre et design responsive.',
    tags: ['React', 'JavaScript', 'CSS'],
    demo: '',
    code: '',
  },
  {
    title: "Sites de L'îlot",
    description: 'Du cahier des charges à la mise en ligne : maquettes Figma puis intégration front-end responsive.',
    tags: ['Figma', 'HTML', 'CSS', 'JavaScript'],
    demo: '',
    code: '',
  },
]

export const interests = ['Randonnée', 'Cuisine']
export const languages = [{ name: 'Anglais', level: 'Notions' }]
