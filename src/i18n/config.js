import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  es: {
    translation: {
      nav: { home: 'Inicio', projects: 'Proyectos', about: 'Sobre mí', skills: 'Competencias', experience: 'Experiencia', contact: 'Contacto' },
      common: { openProject: 'Ver proyecto', downloadCv: 'Descargar CV', contactMe: 'Contactarme', viewCredential: 'Ver certificado' },
      hero: {
        kicker: 'Hola, soy',
        title: 'Precision in Data, Power in Code',
        subtitle: 'Analizo información para la toma de decisiones, combinando criterio de ingeniería con lectura analítica del negocio.',
        body: 'Ingeniero en Sistemas · Full-Stack Developer · Analista de Datos',
        cta: 'Contactame',
        scroll: 'Deslizá para explorar',
      },
      projects: {
        kicker: 'Proyectos',
        title: 'Productos reales, arquitecturas concretas.',
        intro: 'Proyectos digitales pensados para verse sólidos, funcionar bien y sostener una experiencia clara de punta a punta.',
        dfAgency: 'Plataforma web para agencia de representación deportiva. Landing page multi-idioma con sistema de contacto, integraciones de redes sociales y animaciones premium.',
      },
      about: {
        kicker: 'Sobre mí',
        title: 'Datos, software y decisiones con dirección.',
        body: 'Combino habilidades analíticas para transformar datos complejos en decisiones estratégicas con la solidez técnica para construir e implementar aplicaciones escalables. Me interesa trabajar donde el producto no solo se vea bien, sino que explique algo, resuelva algo y pueda sostenerse en el tiempo.',
        credentials: 'Credenciales',
      },
      skills: {
        kicker: 'Competencias',
        title: 'Stack técnico, criterio analítico y hábitos de equipo.',
        hard: 'Hard skills',
        soft: 'Soft skills',
        languages: 'Idiomas',
        categories: { frontend: 'Frontend & UI', backend: 'Backend & APIs', data: 'Datos & BI', workflow: 'Workflow & Calidad' },
        softItems: [
          { icon: 'teams', title: 'Trabajo colaborativo', description: 'Coordinación en entornos ágiles con equipos técnicos y perfiles de producto.' },
          { icon: 'spark', title: 'Adaptabilidad', description: 'Respuesta proactiva ante cambios, incidentes y problemas ambiguos.' },
          { icon: 'target', title: 'Autogestión', description: 'Priorización, aprendizaje continuo y foco en lo que mueve el proyecto.' },
          { icon: 'chart', title: 'Comunicación de datos', description: 'Síntesis de hallazgos técnicos para personas no técnicas.' },
        ],
        languageNames: { spanish: 'Español', english: 'Inglés', italian: 'Italiano' },
        languageLevels: { spanish: 'Nativo', english: 'Avanzado B2', italian: 'Avanzado B2' },
      },
      experience: {
        kicker: 'Trayectoria',
        title: 'Experiencia, educación y aprendizaje aplicado.',
        intro: 'Un recorrido que mezcla construcción de software, análisis de datos y formación en ingeniería.',
        work: 'Experiencia laboral',
        education: 'Educación',
      },
      contact: {
        kicker: 'Contacto',
        title: 'Hablemos',
        intro: 'Completá el formulario y nos ponemos en contacto a la brevedad.',
        name: 'Nombre completo',
        email: 'Email',
        message: 'Mensaje',
        submit: 'Enviar mensaje',
        sending: 'Enviando...',
        missingConfig: 'El formulario está listo, pero faltan configurar las variables de EmailJS y reCAPTCHA.',
        captchaRequired: 'Completá el reCAPTCHA antes de enviar.',
        success: 'Mensaje enviado. Gracias por escribir.',
        error: 'No se pudo enviar el mensaje. Probemos por email directo.',
      },
      footer: 'Todos los derechos reservados.',
    },
  },
  en: {
    translation: {
      nav: { home: 'Home', projects: 'Projects', about: 'About', skills: 'Skills', experience: 'Experience', contact: 'Contact' },
      common: { openProject: 'View project', downloadCv: 'Download CV', contactMe: 'Contact me', viewCredential: 'View credential' },
      hero: { kicker: 'Hi, I am', title: 'Precision in Data, Power in Code', subtitle: 'I analyze information for decision-making, combining engineering judgment with analytical business thinking.', body: 'Information Systems Engineer · Full-Stack Developer · Data Analyst', cta: 'Contact me', scroll: 'Scroll to explore' },
      projects: { kicker: 'Projects', title: 'Real products, concrete architectures.', intro: 'Digital projects designed to feel solid, work well and sustain a clear end-to-end experience.', dfAgency: 'Website for a sports representation agency. Multi-language landing page with contact system, social integrations and premium animations.' },
      about: { kicker: 'About', title: 'Data, software and decisions with direction.', body: 'I combine analytical skills to transform complex data into strategic decisions with the technical strength to build and implement scalable applications. I care about products that do not just look good, but explain something, solve something and can last.', credentials: 'Credentials' },
      skills: {
        kicker: 'Skills', title: 'Technical stack, analytical judgment and team habits.', hard: 'Hard skills', soft: 'Soft skills', languages: 'Languages', categories: { frontend: 'Frontend & UI', backend: 'Backend & APIs', data: 'Data & BI', workflow: 'Workflow & Quality' },
        softItems: [
          { icon: 'teams', title: 'Collaborative work', description: 'Coordination in agile environments with technical teams and product profiles.' },
          { icon: 'spark', title: 'Adaptability', description: 'Proactive response to change, incidents and ambiguous problems.' },
          { icon: 'target', title: 'Self-management', description: 'Prioritization, continuous learning and focus on what moves the project.' },
          { icon: 'chart', title: 'Data communication', description: 'Synthesis of technical findings for non-technical stakeholders.' },
        ],
        languageNames: { spanish: 'Spanish', english: 'English', italian: 'Italian' },
        languageLevels: { spanish: 'Native', english: 'Advanced B2', italian: 'Advanced B2' },
      },
      experience: { kicker: 'Path', title: 'Experience, education and applied learning.', intro: 'A path that blends software development, data analysis and engineering education.', work: 'Work experience', education: 'Education' },
      contact: { kicker: 'Contact', title: 'Let’s talk', intro: 'Complete the form and I will get back to you shortly.', name: 'Full name', email: 'Email', message: 'Message', submit: 'Send message', sending: 'Sending...', missingConfig: 'The form is ready, but EmailJS and reCAPTCHA variables are not configured yet.', captchaRequired: 'Complete the reCAPTCHA before sending.', success: 'Message sent. Thanks for reaching out.', error: 'The message could not be sent. Try direct email instead.' },
      footer: 'All rights reserved.',
    },
  },
  it: {
    translation: {
      nav: { home: 'Home', projects: 'Progetti', about: 'Su di me', skills: 'Competenze', experience: 'Esperienza', contact: 'Contatto' },
      common: { openProject: 'Vedi progetto', downloadCv: 'Scarica CV', contactMe: 'Contattami', viewCredential: 'Vedi certificato' },
      hero: { kicker: 'Ciao, sono', title: 'Precision in Data, Power in Code', subtitle: 'Analizzo informazioni per prendere decisioni, combinando criterio ingegneristico e lettura analitica del business.', body: 'Ingegnere dei Sistemi Informativi · Full-Stack Developer · Data Analyst', cta: 'Contattami', scroll: 'Scorri per esplorare' },
      projects: { kicker: 'Progetti', title: 'Prodotti reali, architetture concrete.', intro: 'Progetti digitali pensati per essere solidi, funzionare bene e sostenere un’esperienza chiara end-to-end.', dfAgency: 'Sito web per un’agenzia di rappresentanza sportiva. Landing page multi-lingua con sistema di contatto, integrazioni social e animazioni premium.' },
      about: { kicker: 'Su di me', title: 'Dati, software e decisioni con direzione.', body: 'Combino capacità analitiche per trasformare dati complessi in decisioni strategiche con solidità tecnica per costruire e implementare applicazioni scalabili. Mi interessano prodotti che non solo siano belli, ma che spieghino, risolvano e durino.', credentials: 'Credenziali' },
      skills: {
        kicker: 'Competenze', title: 'Stack tecnico, criterio analitico e abitudini di team.', hard: 'Hard skills', soft: 'Soft skills', languages: 'Lingue', categories: { frontend: 'Frontend & UI', backend: 'Backend & API', data: 'Dati & BI', workflow: 'Workflow & Qualità' },
        softItems: [
          { icon: 'teams', title: 'Collaborazione', description: 'Coordinamento in ambienti agili con team tecnici e profili prodotto.' },
          { icon: 'spark', title: 'Adattabilità', description: 'Risposta proattiva a cambiamenti, incidenti e problemi ambigui.' },
          { icon: 'target', title: 'Autogestione', description: 'Priorità, apprendimento continuo e focus su ciò che fa avanzare il progetto.' },
          { icon: 'chart', title: 'Comunicazione dati', description: 'Sintesi di risultati tecnici per stakeholder non tecnici.' },
        ],
        languageNames: { spanish: 'Spagnolo', english: 'Inglese', italian: 'Italiano' },
        languageLevels: { spanish: 'Nativo', english: 'Avanzato B2', italian: 'Avanzato B2' },
      },
      experience: { kicker: 'Percorso', title: 'Esperienza, formazione e apprendimento applicato.', intro: 'Un percorso che unisce sviluppo software, analisi dati e formazione ingegneristica.', work: 'Esperienza lavorativa', education: 'Formazione' },
      contact: { kicker: 'Contatto', title: 'Parliamo', intro: 'Completa il modulo e ti rispondo a breve.', name: 'Nome completo', email: 'Email', message: 'Messaggio', submit: 'Invia messaggio', sending: 'Invio...', missingConfig: 'Il modulo è pronto, ma mancano le variabili EmailJS e reCAPTCHA.', captchaRequired: 'Completa il reCAPTCHA prima di inviare.', success: 'Messaggio inviato. Grazie per aver scritto.', error: 'Non è stato possibile inviare il messaggio. Prova via email diretta.' },
      footer: 'Tutti i diritti riservati.',
    },
  },
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'es',
  fallbackLng: 'es',
  interpolation: { escapeValue: false },
})

export default i18n
