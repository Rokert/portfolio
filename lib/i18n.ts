export type Lang = "ES" | "EN";

export const UI: Record<Lang, {
  badge: string;
  tagline: string;
  contact: string;
  viewProjects: string;
  projectsTitle: string;
  projectsRange: string;
  projectsCount: (n: number) => string;
  description: string;
  stack: string;
  visitSite: string;
  loadingDemo: string;
  demoPending: string;
  footer: string;
  // About
  aboutLabel: string;
  aboutStatement: string;
  aboutBio: string;
  // Capabilities
  capLabel: string;
  capTitle: string;
  // Clients
  clientsLabel: string;
  // Experience
  expLabel: string;
  expTitle: string;
  // CTA
  ctaTitle: string;
  ctaSub: string;
  downloadCv: string;
  cvHref: string;
}> = {
  ES: {
    badge:         "Medellín · Freelance, worldwide",
    tagline:       "Desarrollo videojuegos, experiencias XR (VR, AR y MR) y productos web full-stack con Unity, C#, React, Next.js y Three.js.",
    contact:       "Contactar",
    viewProjects:  "Ver proyectos ↓",
    projectsTitle: "Proyectos",
    projectsRange: "2022 – 2026",
    projectsCount: (n) => `${n} proyectos · click para ver demo`,
    description:   "Descripción",
    stack:         "Stack",
    visitSite:     "Ver sitio",
    loadingDemo:   "Cargando demo…",
    demoPending:   "Demo en construcción",
    footer:        "Julian · Senior Interactive Developer",
    aboutLabel:    "Sobre mí",
    aboutStatement:"Construyo cosas que viven en el límite de lo que browsers, engines y dispositivos pueden hacer.",
    aboutBio:      "Empecé haciendo videojuegos en 2014 y nunca paré. Ocho años en Medea Interactiva — VR, AR y serious games para empresas. Luego Makata Studio, donde el stack se amplió: WebGPU, React Three Fiber, Three.js, iOS, e-commerce headless y herramientas creativas. Sigo escribiendo código todos los días.",
    capLabel:      "Qué construyo",
    capTitle:      "Especialidades",
    clientsLabel:  "Construido para",
    expLabel:      "Experiencia",
    expTitle:      "Donde he estado",
    ctaTitle:      "Construyamos algo.",
    ctaSub:        "Disponible para freelance, contratos y roles de producto.",
    downloadCv:    "Descargar CV",
    cvHref:        "/Julian-Munoz-CV-ES.pdf",
  },
  EN: {
    badge:         "Medellín · Freelance, worldwide",
    tagline:       "I build games, XR experiences (VR, AR and MR) and full-stack web products with Unity, C#, React, Next.js and Three.js.",
    contact:       "Contact",
    viewProjects:  "View projects ↓",
    projectsTitle: "Projects",
    projectsRange: "2022 – 2026",
    projectsCount: (n) => `${n} projects · click to view demo`,
    description:   "Description",
    stack:         "Stack",
    visitSite:     "Visit site",
    loadingDemo:   "Loading demo…",
    demoPending:   "Demo coming soon",
    footer:        "Julian · Senior Interactive Developer",
    aboutLabel:    "About",
    aboutStatement:"I build things that live at the edge of what browsers, engines and devices can do.",
    aboutBio:      "Started making video games in 2014 and never stopped. Eight years at Medea Interactiva — VR, AR and serious games for corporate clients. Then Makata Studio, where the stack grew: WebGPU, React Three Fiber, Three.js, iOS, headless e-commerce and creative tools. Still writing code every day.",
    capLabel:      "What I build",
    capTitle:      "Specialties",
    clientsLabel:  "Built for",
    expLabel:      "Experience",
    expTitle:      "Where I've been",
    ctaTitle:      "Let's ship something.",
    ctaSub:        "Open to freelance, contracts and product roles.",
    downloadCv:    "Download CV",
    cvHref:        "/Julian-Munoz-CV-EN.pdf",
  },
};
