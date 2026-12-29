import { ABOUT_DESCRIPTION, BLOG_DESCRIPTION, COOKIES_DESCRIPTION, TAGS_DESCRIPTION } from '@/lib/site';

export type SearchEntry = {
  title: string;
  description: string;
  tags: string[];
  body: string;
  url: string;
};

export const PAGE_SEARCH_ENTRIES_EN: SearchEntry[] = [
  {
    title: 'Home',
    description:
      'Lawyer and UX/UI design specialist applying Enterprise Design Thinking and artificial intelligence for LegalTech, digital forensics, and Compliance Office. SHA256.US focus areas: mobile devices, digital evidence, and electronic documents.',
    tags: ['UX/UI', 'Enterprise Design Thinking', 'LegalTech', 'Compliance Office', 'IBM', 'Digital Forensics'],
    body: 'Jull Ortiz. Lawyer, UX/UI Design Specialist, Enterprise Design Thinking, legal interfaces, IBM technology, IBM Carbon Design System, LegalTech, Compliance Office, Governed AI, On-Premise AI, Oracle, Explainable AI (XAI), RAG, Document Intelligence, Data Governance, Chain of Custody, SHA256.US, mobile devices, repair, data extraction, digital evidence, electronic documents, metadata, contracts, digital forensics, legal analysis, compliance and technical documentation.',
    url: '/',
  },
  {
    title: 'Blog',
    description: BLOG_DESCRIPTION,
    tags: [],
    body: 'All blog posts on digital forensics, digital evidence, hash verification, and technical reports.',
    url: '/blog/',
  },
  {
    title: 'Tags',
    description: TAGS_DESCRIPTION,
    tags: [],
    body: 'Browse blog posts by tag.',
    url: '/tags/',
  },
  {
    title: 'About me',
    description: ABOUT_DESCRIPTION,
    tags: ['career', 'education', 'UX/UI', 'Enterprise Design Thinking', 'LegalTech', 'Compliance Office', 'IBM'],
    body: 'Jull Ortiz. Lawyer and UX/UI Design Specialist applying Enterprise Design Thinking focused on artificial intelligence for LegalTech, digital forensics, and Compliance Office, creating legal-domain interfaces with IBM technology. Law degree, UNELLEZ, Barinas (2005-2010); Specialization in Digital Design, Web and Programming, Mentors International / Mentors4EDU (2022-2024), including Web Design and Programming certification (Trujillo, Sept-Dec 2023). SUSCERTE Basic Foundations of Digital Forensics (Feb 2026); IBM SkillsBuild Cybersecurity Fundamentals, User Experience Design Fundamentals, AI Fundamentals, Career Management Essentials; Coursera patent research, Agile project management with Google. Processes on IBM and Oracle ecosystems, IBM Carbon Design System, Explainable AI (XAI), RAG, Document Intelligence, Chain of Custody, NIST AI RMF, ISO/IEC 27001, ISO/IEC 42001, ISO/IEC 27037, User-Centered Design (UCD), AIDAR model. Experience: Independent Lawyer & AI UX/UI Design Specialist (2026-present), Virtual Engine Marketing (2024-2026), SinnerArt (2022-2023).',
    url: '/experience/',
  },
  {
    title: 'Projects',
    description:
      'Official 6-repository ecosystem for LegalTech UX/UI, Compliance Office, Android digital forensics, and governed local AI.',
    tags: ['portfolio', 'open source', 'LegalTech', 'Compliance Office', 'IBM'],
    body: 'Forensic Chief Compliance Officer FCCO, IPEDPY, JullForensics, JullAssist LegalTech XAI, JullEditor BeeAI Granite Docling, and SHA256.US official portal.',
    url: '/projects/',
  },
  {
    title: 'Cookie policy',
    description: 'Technical local storage and privacy details for Jull Ortiz’s site.',
    tags: ['privacy', 'cookies', 'legal'],
    body: 'Information about technical local storage (notice acceptance) and privacy by design without tracking cookies.',
    url: '/cookies/',
  },
];

export const PAGE_SEARCH_ENTRIES_ES: SearchEntry[] = [
  {
    title: 'Inicio',
    description:
      'Abogado y especialista en diseño UX/UI que implementa Enterprise Design Thinking e inteligencia artificial con tecnología IBM para LegalTech, informática forense y Compliance Office. Áreas del proyecto SHA256.US: dispositivos móviles, evidencia digital y documentos electrónicos.',
    tags: ['UX/UI', 'Enterprise Design Thinking', 'LegalTech', 'Compliance Office', 'IBM', 'Informática forense'],
    body: 'Jull Ortiz. Abogado, especialista en diseño UX/UI, Enterprise Design Thinking, interfaces jurídicas, tecnología IBM, IBM Carbon Design System, LegalTech, Compliance Office, IA gobernada, On-Premise AI, Oracle, Explainable AI (XAI), RAG, inteligencia documental, gobernanza de datos, cadena de custodia, SHA256.US, dispositivos móviles, reparación, extracción de información, evidencia digital, documentos electrónicos, metadatos, contratos, informática forense, análisis técnico-jurídico, cumplimiento y documentación digital.',
    url: '/',
  },
  {
    title: 'Blog',
    description: 'Notas, ideas y cosas que vale la pena compartir',
    tags: [],
    body: 'Todas las publicaciones del blog sobre informática forense, evidencia digital, hash SHA-256 y dictámenes técnicos.',
    url: '/blog/',
  },
  {
    title: 'Etiquetas',
    description: 'Artículos agrupados por etiqueta',
    tags: [],
    body: 'Explora las publicaciones por etiqueta.',
    url: '/tags/',
  },
  {
    title: 'Sobre mí',
    description:
      'Perfil de Jull Ortiz: abogado y especialista en diseño UX/UI que implementa Enterprise Design Thinking e inteligencia artificial con tecnología IBM para LegalTech, informática forense y Compliance Office.',
    tags: ['trayectoria', 'formación', 'UX/UI', 'Enterprise Design Thinking', 'LegalTech', 'Compliance Office', 'IBM'],
    body: 'Jull Ortiz. Abogado y especialista en diseño UX/UI que implementa Enterprise Design Thinking enfocado en inteligencia artificial para LegalTech, informática forense y Compliance Office, desarrollando interfaces jurídicas con tecnología IBM. Licenciatura en Derecho, UNELLEZ, Barinas (2005-2010); Especialidad en Diseño Digital, Web y Programación, Mentors International / Mentors4EDU (2022-2024), incluyendo certificación en Diseño y Programación Web (Trujillo, sept-dic 2023). Fundamentos Básicos de la Informática Forense, SUSCERTE (feb 2026); IBM SkillsBuild: Cybersecurity Fundamentals, User Experience Design Fundamentals, AI Fundamentals, Career Management Essentials; Coursera: búsqueda de patentes, gestión Agile con Google. Interfaces sobre tecnología IBM e IBM Carbon Design System, Oracle, Explainable AI (XAI), RAG, ingesta y estructuración documental, cadena de custodia, NIST AI RMF, ISO/IEC 27001, ISO/IEC 42001, ISO/IEC 27037, diseño centrado en las personas (UCD) y modelo AIDAR. Trayectoria: Abogado y Especialista en Diseño UX/UI para IA independiente (2026-actualidad), Virtual Engine Marketing (2024-2026), SinnerArt (2022-2023).',
    url: '/experience/',
  },
  {
    title: 'Proyectos',
    description:
      'Ecosistema oficial de 6 repositorios de LegalTech UX/UI, Compliance Office, informática forense Android e IA local con tecnología IBM.',
    tags: ['portafolio', 'código', 'LegalTech', 'Compliance Office', 'IBM'],
    body: 'Forensic Chief Compliance Officer FCCO, IPEDPY, JullForensics, JullAssist LegalTech XAI, JullEditor BeeAI Granite Docling y portal oficial SHA256.US.',
    url: '/projects/',
  },
  {
    title: 'Política de cookies',
    description: COOKIES_DESCRIPTION,
    tags: ['privacidad', 'cookies', 'legal'],
    body: 'Información sobre almacenamiento técnico local esencial (consentimiento) y privacidad por diseño sin cookies de rastreo publicitario.',
    url: '/cookies/',
  },
  {
    title: 'Bienvenida al sitio',
    description: 'Un recorrido breve por este sitio personal y su tema de colores estacionales.',
    tags: ['Guía', 'Astro'],
    body: 'Este sitio está construido con Astro y el tema Astro Seasons. El diseño cambia de paleta según la estación. Puedes elegir colores y cambiar el idioma.',
    url: '/blog/bienvenida/',
  },
];
