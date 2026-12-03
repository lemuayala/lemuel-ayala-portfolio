/**
 * Textos de la interfaz. El español es la fuente: define la forma, y el inglés debe tener exactamente las mismas claves
 * (TypeScript avisa si falta o sobra una). El contenido largo (proyectos, trabajos, formación) vive en src/content/.
 * `{years}` y similares se completan con `format()`.
 */
const es = {
  meta: {
    title: 'Lemuel Ayala — AI Software Engineer',
    description:
      'Lemuel Ayala, AI Software Engineer full stack con más de {years} años de experiencia en .NET, React y Angular. Trabajo con agentes de IA en todo el flujo de desarrollo.',
  },
  a11y: {
    skipToContent: 'Saltar al contenido',
    mainNav: 'Secciones',
    openMenu: 'Abrir menú',
    toggleTheme: 'Cambiar entre tema claro y oscuro',
    switchLanguage: 'Read this page in English',
    newTab: '(se abre en otra pestaña)',
  },
  nav: {
    about: 'Sobre mí',
    experience: 'Trayectoria',
    projects: 'Proyectos',
    contact: 'Contacto',
    otherLanguage: 'EN',
  },
  hero: {
    available: 'Disponible para nuevos proyectos',
    role: 'AI Software Engineer',
    description:
      'Más de {years} años construyendo productos web y móviles de punta a punta. Hoy desarrollo micro frontends con Angular para compliance y trabajo con agentes de IA (Claude Code, Cursor y Codex) en todo mi flujo, de la arquitectura a los tests. Clientes como YPF, Uber, Mercado Libre y Ficohsa.',
    ctaProjects: 'Ver proyectos',
    ctaCv: 'Descargar CV',
    marquee: ['AI Engineer', 'Full stack', 'Micro frontends', 'Angular', '.NET', 'React'],
  },
  about: {
    eyebrow: '02 — Sobre mí',
    title: ['Software con IA,', '*criterio de ingeniería*'],
    body: 'Soy analista programador universitario por la Universidad Nacional de Jujuy, donde estoy cursando la Licenciatura en Informática Educativa. Trabajo en todo el ciclo de un producto: desde la base de datos y la API en .NET hasta micro frontends en Angular e interfaces en React cuidadas al detalle. Uso la IA para ir más rápido sin bajar la calidad: yo defino la arquitectura y reviso cada cambio; los agentes ejecutan, prueban y documentan.',
    photoPlaceholder: 'Foto próximamente',
    photoAlt: 'Lemuel Ayala',
    stats: {
      years: 'años de experiencia',
      countries: 'países en los que trabajé',
      projects: 'proyectos propios',
    },
    skillsLabel: 'Tecnologías',
    aiTitle: 'IA en mi flujo de trabajo',
    aiTools: [
      { name: 'Claude Code', use: 'Agentes para refactors, funcionalidades completas, revisión de código y documentación.' },
      { name: 'Cursor', use: 'Edición asistida en el día a día y navegación de bases de código grandes.' },
      { name: 'Codex', use: 'Tareas en paralelo y en la nube: tests, migraciones y pull requests.' },
    ],
  },
  experience: {
    eyebrow: '03 — Trayectoria',
    title: ['Experiencia'],
    lead: 'Empresa, cliente y stack de cada etapa, de la más reciente a la primera.',
    present: 'hoy',
    client: 'Cliente',
    educationTitle: 'Formación',
    inProgressSince: 'en curso desde {year}',
    coursesTitle: 'Cursos y certificaciones',
  },
  projects: {
    eyebrow: '04 — Proyectos',
    title: ['Trabajo *destacado*'],
    seeAll: 'Ver todos en GitHub',
    demo: 'Ver demo',
    code: 'Código',
    noPreview: 'Captura próximamente',
    previewAlt: 'Captura de {title}',
    status: { completed: 'Completado', 'in-progress': 'En desarrollo' },
    highlights: { role: 'Rol', impact: 'Impacto', scope: 'Alcance' },
  },
  contact: {
    eyebrow: '05 — Contacto',
    title: ['Construyamos', '*algo juntos*'],
    lead: 'Estoy abierto a posiciones full time y a proyectos freelance. Contame tu idea y te respondo en menos de 48 horas.',
    directEmail: 'O escribime directo',
    form: {
      name: 'Nombre',
      namePlaceholder: 'Tu nombre',
      email: 'Email',
      emailPlaceholder: 'nombre@empresa.com',
      message: 'Mensaje',
      messagePlaceholder: 'Contame en qué estás trabajando',
      submit: 'Enviar mensaje',
      sending: 'Enviando…',
      success: '¡Listo! Tu mensaje llegó. Te respondo pronto.',
      error: 'No se pudo enviar el mensaje. Probá de nuevo o escribime por email.',
      recaptchaError: 'Confirmá que no sos un robot para enviar el mensaje.',
      unavailable: 'El formulario no está disponible en este momento. Escribime por email y te respondo enseguida.',
    },
  },
  footer: {
    builtWith: 'Hecho con Astro, React y Tailwind CSS',
  },
};

export type UiDictionary = typeof es;

const en: UiDictionary = {
  meta: {
    title: 'Lemuel Ayala — AI Software Engineer',
    description:
      'Lemuel Ayala, full stack AI Software Engineer with {years}+ years of experience in .NET, React and Angular. I work with AI agents across the whole development workflow.',
  },
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Sections',
    openMenu: 'Open menu',
    toggleTheme: 'Switch between light and dark theme',
    switchLanguage: 'Leer esta página en español',
    newTab: '(opens in a new tab)',
  },
  nav: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    contact: 'Contact',
    otherLanguage: 'ES',
  },
  hero: {
    available: 'Available for new projects',
    role: 'AI Software Engineer',
    description:
      '{years}+ years building web and mobile products end to end. Today I build Angular micro frontends for compliance and work with AI agents (Claude Code, Cursor and Codex) across my whole workflow, from architecture to tests. Clients include YPF, Uber, Mercado Libre and Ficohsa.',
    ctaProjects: 'See projects',
    ctaCv: 'Download résumé',
    marquee: ['AI Engineer', 'Full stack', 'Micro frontends', 'Angular', '.NET', 'React'],
  },
  about: {
    eyebrow: '02 — About',
    title: ['Software built with AI,', '*engineered with care*'],
    body: 'I’m a University Programmer Analyst from the National University of Jujuy, where I’m now studying for a Bachelor’s in Educational Computing. I work across the whole product lifecycle: from the database and the .NET API to Angular micro frontends and carefully crafted React interfaces. I use AI to move faster without lowering the bar: I set the architecture and review every change; the agents implement, test and document.',
    photoPlaceholder: 'Photo coming soon',
    photoAlt: 'Lemuel Ayala',
    stats: {
      years: 'years of experience',
      countries: 'countries worked in',
      projects: 'personal projects',
    },
    skillsLabel: 'Technologies',
    aiTitle: 'AI in my workflow',
    aiTools: [
      { name: 'Claude Code', use: 'Agents for refactors, complete features, code review and documentation.' },
      { name: 'Cursor', use: 'Assisted editing day to day and navigating large codebases.' },
      { name: 'Codex', use: 'Parallel and cloud tasks: tests, migrations and pull requests.' },
    ],
  },
  experience: {
    eyebrow: '03 — Experience',
    title: ['Experience'],
    lead: 'Company, client and stack for each stage, from the most recent to the first.',
    present: 'present',
    client: 'Client',
    educationTitle: 'Education',
    inProgressSince: 'in progress since {year}',
    coursesTitle: 'Courses and certifications',
  },
  projects: {
    eyebrow: '04 — Projects',
    title: ['Featured *work*'],
    seeAll: 'See all on GitHub',
    demo: 'Live demo',
    code: 'Code',
    noPreview: 'Screenshot coming soon',
    previewAlt: 'Screenshot of {title}',
    status: { completed: 'Completed', 'in-progress': 'In progress' },
    highlights: { role: 'Role', impact: 'Impact', scope: 'Scope' },
  },
  contact: {
    eyebrow: '05 — Contact',
    title: ['Let’s build', '*something together*'],
    lead: 'I’m open to full-time roles and freelance projects. Tell me about your idea and I’ll reply within 48 hours.',
    directEmail: 'Or email me directly',
    form: {
      name: 'Name',
      namePlaceholder: 'Your name',
      email: 'Email',
      emailPlaceholder: 'name@company.com',
      message: 'Message',
      messagePlaceholder: 'Tell me what you’re working on',
      submit: 'Send message',
      sending: 'Sending…',
      success: 'Done! Your message arrived. I’ll get back to you soon.',
      error: 'The message could not be sent. Please try again or email me.',
      recaptchaError: 'Please confirm you’re not a robot to send the message.',
      unavailable: 'The form is not available right now. Email me and I’ll reply right away.',
    },
  },
  footer: {
    builtWith: 'Built with Astro, React and Tailwind CSS',
  },
};

export const ui = { es, en } as const;
