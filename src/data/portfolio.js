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
  },
]

export const experience = [
  {
    type: 'work',
    company: 'DF-Agency',
    role: 'Desarrollador de Software',
    period: 'Jun 2025 - Actualidad',
    logo: '/assets/df-agencylogo.jpg',
    bullets: [
      'Desarrollo de aplicaciones web con React, Angular, TypeScript y JavaScript.',
      'Diseño e integración de APIs RESTful y lógica de negocio escalable.',
      'Modelado UML/MBSE, pruebas unitarias e integración dentro de flujos Scrum/Jira.',
    ],
  },
  {
    type: 'work',
    company: 'Murne S.A.',
    role: 'Analista de Datos',
    period: 'Ene 2024 - Jun 2025',
    logo: '/assets/murnesalogo.png',
    bullets: [
      'Análisis exploratorio y procesamiento de datos con Python, Pandas y NumPy.',
      'Dashboards de Power BI para decisiones operativas basadas en datos.',
      'Modelos de Machine Learning, APIs con FastAPI y consultas SQL avanzadas.',
    ],
  },
  {
    type: 'education',
    company: 'Universidad Tecnológica Nacional',
    role: 'Ingeniería en Sistemas de Información',
    period: 'Ene 2021 - Dic 2025',
    logo: '/assets/UTNlogo.jpg',
    bullets: [
      'Formación en arquitectura de software, bases de datos, sistemas y gestión tecnológica.',
      'Enfoque práctico en ingeniería, análisis y resolución de problemas complejos.',
    ],
  },
]

export const credentials = [
  { name: 'Cambridge English', detail: 'First Certificate - B2', logo: '/assets/cambridgelogo.png', file: '/assets/FirstCertificate.pdf' },
  { name: 'Power BI', detail: 'Business intelligence training', logo: '/assets/santanderopenacademylogo.png', file: '/assets/Power BI.pdf' },
]

export const skillCategories = [
  { key: 'frontend', items: ['React', 'Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind', 'Figma'] },
  { key: 'backend', items: ['Node.js', 'FastAPI', 'REST APIs', 'Postman', 'Testing'] },
  { key: 'data', items: ['Python', 'Pandas', 'NumPy', 'SQL', 'Power BI', 'Matplotlib', 'Machine Learning'] },
  { key: 'workflow', items: ['Git', 'GitHub', 'Jira', 'UML/MBSE', 'CRISP-DM', 'Metodologías ágiles'] },
]

export const languages = [
  { key: 'spanish' },
  { key: 'english' },
  { key: 'italian' },
]
