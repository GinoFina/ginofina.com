export const profile = {
  name: 'Gino Fina',
  role: 'Full-Stack Developer & Data Analyst',
  email: 'gino_fina@hotmail.com',
  phone: '+543413292150',
  phoneLabel: '(+54) 341 329 2150',
  telegram: 'https://t.me/ginofina',
  telegramLabel: '@ginofina',
  location: 'Rosario, Argentina',
  github: 'https://github.com/GinoFina',
  linkedin: 'https://www.linkedin.com/in/ginofina',
  cvEs: '/assets/Fina, Gino - CV (Español).pdf',
  cvEn: '/assets/Fina, Gino - CV (English).pdf',
  photo: '/assets/FotoPerfil.png',
}

export const projects = [
  {
    title: 'DF Agency',
    url: 'https://df-agency.vercel.app/',
    image: '/assets/screenshotdf-agencypage.png',
    tags: ['React', 'Vite', 'Tailwind', 'EmailJS', 'i18n'],
    descriptionKey: 'projects.dfAgency',
  },
  {
    title: 'Estacionamiento.ai',
    url: 'https://github.com/GinoFina/estacionamiento.ai',
    image: '/assets/screenshotestacionamientoia.png',
    tags: ['Python', 'FastAPI', 'OpenCV', 'Machine Learning', 'Mercado Pago', 'SQLite', 'Tailwind'],
    descriptionKey: 'projects.estacionamientoIa',
  },
]

// Each experience item uses i18n keys for role, period and bullets
export const experience = [
  {
    type: 'work',
    company: 'DF-Agency',
    roleKey: 'experience.items.dfAgency.role',
    periodKey: 'experience.items.dfAgency.period',
    logo: '/assets/df-agencylogo.jpg',
    bulletsKey: 'experience.items.dfAgency.bullets',
    bulletsCount: 3,
  },
  {
    type: 'work',
    company: 'Murne S.A.',
    roleKey: 'experience.items.murne.role',
    periodKey: 'experience.items.murne.period',
    logo: '/assets/murnesalogo.png',
    bulletsKey: 'experience.items.murne.bullets',
    bulletsCount: 3,
  },
  {
    type: 'education',
    company: 'Universidad Tecnológica Nacional',
    roleKey: 'experience.items.utn.role',
    periodKey: 'experience.items.utn.period',
    logo: '/assets/UTNlogo.jpg',
    bulletsKey: 'experience.items.utn.bullets',
    bulletsCount: 2,
  },
]

export const credentials = [
  { name: 'Cambridge English', detail: 'First Certificate - B2', logo: '/assets/cambridgelogo.png', file: '/assets/FirstCertificate.pdf' },
  { name: 'Power BI', detail: 'Business intelligence training', logo: '/assets/santanderopenacademylogo.png', file: '/assets/Power BI.pdf' },
]

export const skillCategories = [
  { key: 'frontend', items: ['React', 'Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind', 'SASS', 'Bootstrap', 'Angular Material', 'Figma'] },
  { key: 'backend', items: ['Node.js', '.NET (C#)', 'Entity Framework', 'FastAPI', 'REST APIs', 'JWT', 'MySQL', 'Postman', 'Testing'] },
  { key: 'data', items: ['Python', 'Pandas', 'NumPy', 'SQL', 'Power BI', 'Scikit-Learn', 'OpenCV', 'LangChain', 'OpenAI', 'Matplotlib', 'Machine Learning'] },
  { key: 'workflow', items: ['Git', 'GitHub', 'Jira', 'UML/MBSE', 'DER', 'CRISP-DM', 'Metodologías ágiles', 'Claude Code'] },
]

export const languages = [
  { key: 'spanish' },
  { key: 'english' },
  { key: 'italian' },
]
