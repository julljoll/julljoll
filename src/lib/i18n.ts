export type Locale = 'es' | 'en';

const messages = {
  es: {
    language: 'Idioma',
    switchLanguage: 'English',
    home: 'Inicio',
    blog: 'Blog',
    about: 'Sobre mí',
    projects: 'Proyectos',
    tags: 'Etiquetas',
    navOverview: 'Overview',
    navPortfolio: 'Portfolio',
    navEcosystem: 'Ecosistema SHA256.US',
    navContact: 'Contacto',
    onThisPage: 'En esta página',
    search: 'Buscar',
    searchLabel: 'Buscar (Ctrl+K)',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    whatsapp: 'WhatsApp',
    instagram: 'Instagram',
    x: 'X',
    email: 'Correo electrónico',
    website: 'Sitio web',
    rss: 'Fuente RSS',
    blogDescription: 'Notas, ideas y análisis técnico sobre IA gobernada e informática forense',
    tagsDescription: 'Artículos agrupados por etiqueta',
    aboutDescription:
      'Perfil de Jull Ortiz: abogado y especialista en diseño UX/UI que implementa Enterprise Design Thinking e inteligencia artificial con tecnología IBM para LegalTech, informática forense y Compliance Office.',
    projectsDescription:
      'Ecosistema oficial de 6 repositorios encabezados por Forensic Chief Compliance Officer (FCCO) y SHA256.US: interfaces jurídicas con IBM Carbon e inteligencia artificial, informática forense Android (IPEDPY, JullForensics), asistencia XAI (JullAssist) y estación editorial local con IBM Granite (JullEditor).',
    browseTags: 'Ver por etiqueta',
    noPosts: 'Aún no hay publicaciones. Vuelve pronto.',
    latest: 'Nuevo',
    articleSections: 'Secciones del artículo',
    posts: 'publicaciones',
    post: 'publicación',
    nothingHere: 'Todavía no hay nada. Vuelve pronto.',
    notFound: 'página no encontrada',
    notFoundDescription: 'Esta página no existe. Puede que se haya movido, eliminado o que nunca se publicara.',
    goHome: 'Ir al inicio',
    browseBlog: 'Ver el blog',
    footerSource: 'Código fuente',
    cookies: 'Política de cookies',
    cookiesBannerText:
      'Utilizamos almacenamiento local técnico esencial (confirmación del aviso) para garantizar el funcionamiento del sitio conforme a nuestra política de cookies.',
    cookiesBannerAccept: 'Aceptar',
    cookiesBannerMore: 'Más información',
    mapsLink: 'Firma SHA256.US en Google Maps',
    searchPlaceholder: 'Buscar publicaciones y etiquetas',
    searchQuery: 'Consulta de búsqueda',
    searchResults: 'Resultados de búsqueda',
    searchType: 'Escribe para buscar',
    searchError: 'No se pudo cargar el índice de búsqueda.',
    noMatches: (query: string) => `No hay resultados para «${query}»`,
    searchNavigation: 'navegar',
    searchOpen: 'abrir',
    close: 'Cerrar',
  },
  en: {
    language: 'Language',
    switchLanguage: 'Español',
    home: 'Home',
    blog: 'Blog',
    about: 'About me',
    projects: 'Projects',
    tags: 'Tags',
    navOverview: 'Overview',
    navPortfolio: 'Portfolio',
    navEcosystem: 'SHA256.US Ecosystem',
    navContact: 'Contact',
    onThisPage: 'On this page',
    search: 'Search',
    searchLabel: 'Search (Ctrl+K)',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    whatsapp: 'WhatsApp',
    instagram: 'Instagram',
    x: 'X',
    email: 'Email',
    website: 'Website',
    rss: 'RSS feed',
    blogDescription: 'Notes, ideas, and technical analysis on governed AI and digital forensics',
    tagsDescription: 'Posts grouped by tag',
    aboutDescription:
      'Jull Ortiz’s profile: lawyer and UX/UI design specialist applying Enterprise Design Thinking and IBM AI technology to design legal interfaces for LegalTech, digital forensics, and Compliance Office.',
    projectsDescription:
      'Official 6-repository ecosystem led by Forensic Chief Compliance Officer (FCCO) and SHA256.US: legal interfaces built with IBM Carbon and artificial intelligence, Android digital forensics (IPEDPY, JullForensics), XAI assistance (JullAssist), and a local IBM Granite editorial workstation (JullEditor).',
    browseTags: 'Browse by tag',
    noPosts: 'No posts yet, check back soon.',
    latest: 'latest',
    articleSections: 'Article sections',
    posts: 'posts',
    post: 'post',
    nothingHere: 'Nothing here yet — check back soon.',
    notFound: 'page not found',
    notFoundDescription: "This page doesn't exist. It may have been moved, deleted, or never published.",
    goHome: 'Go home',
    browseBlog: 'Browse the blog',
    footerSource: 'Source code',
    cookies: 'Cookie policy',
    cookiesBannerText:
      'We use essential technical local storage (notice acknowledgment) to ensure site functionality in accordance with our cookie policy.',
    cookiesBannerAccept: 'Accept',
    cookiesBannerMore: 'More information',
    mapsLink: 'SHA256.US on Google Maps',
    searchPlaceholder: 'Search posts and tags',
    searchQuery: 'Search query',
    searchResults: 'Search results',
    searchType: 'Type to search',
    searchError: 'Search index could not be loaded.',
    noMatches: (query: string) => `No matches for "${query}"`,
    searchNavigation: 'navigate',
    searchOpen: 'open',
    close: 'Close',
  },
} as const;

export function getMessages(locale: Locale) {
  return messages[locale];
}

export function localizedPath(path: string, locale: Locale): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const defaultPath = normalizedPath.replace(/^\/en(?=\/|$)/, '') || '/';
  return locale === 'en' ? `/en${defaultPath === '/' ? '/' : defaultPath}` : defaultPath;
}

export function getLocale(pathname: string): Locale {
  return /^\/en(?:\/|$)/.test(pathname) ? 'en' : 'es';
}
