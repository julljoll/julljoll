import type { Locale } from '@/lib/i18n';

export interface FeaturedProject {
  name: string;
  repoSlug: string;
  url: string;
  gitUrl: string;
  coverImage: string;
  coverAlt: Record<Locale, string>;
  primary?: boolean;
  role: Record<Locale, string>;
  description: Record<Locale, string>;
  focus: Record<Locale, string[]>;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    name: 'Forensic Chief Compliance Officer (FCCO)',
    repoSlug: 'julljoll/forensic-chief-compliance-officer',
    url: 'https://github.com/julljoll/forensic-chief-compliance-officer',
    gitUrl: 'https://github.com/julljoll/forensic-chief-compliance-officer.git',
    coverImage: '/assets/projects/fcco.webp',
    coverAlt: {
      es: 'Ilustración isométrica Carbon de cadena de custodia en seis fases y compuertas criptográficas SHA-256.',
      en: 'Carbon isometric illustration of a six-phase chain-of-custody pipeline and SHA-256 cryptographic gates.',
    },
    primary: true,
    role: {
      es: 'Proyecto principal · Cadena de Custodia y Compliance Forense',
      en: 'Flagship Project · Chain of Custody & Forensic Compliance',
    },
    description: {
      es: 'Plataforma canónica de gobernanza pericial, trazabilidad de evidencia digital y cumplimiento legal construida sobre Astro e IBM Carbon v11 + Carbon for AI. Implementa un ciclo pericial en 6 fases (F0–F5) regulado por compuertas criptográficas (Cryptographic Gating), catálogo de 13 planillas y dictámenes judiciales verificables e inmutabilidad SHA-256 bajo RFC 8785 y NIST 800-63B.',
      en: 'Canonical forensic governance, digital evidence traceability, and legal compliance platform built with Astro and IBM Carbon v11 + Carbon for AI. Implements a 6-phase forensic lifecycle (F0–F5) enforced by cryptographic gating, a catalog of 13 verifiable judicial templates and expert reports, and SHA-256 immutability under RFC 8785 and NIST 800-63B.',
    },
    focus: {
      es: ['IBM Carbon v11', 'Cadena de custodia', 'SHA-256 · RFC 8785', 'Compliance Office', 'Astro'],
      en: ['IBM Carbon v11', 'Chain of custody', 'SHA-256 · RFC 8785', 'Compliance Office', 'Astro'],
    },
  },
  {
    name: 'IPEDPY',
    repoSlug: 'julljoll/IPEDPY',
    url: 'https://github.com/julljoll/IPEDPY',
    gitUrl: 'https://github.com/julljoll/IPEDPY.git',
    coverImage: '/assets/projects/ipedpy.webp',
    coverAlt: {
      es: 'Ilustración arquitectónica Carbon de análisis e indexación forense en solo lectura de imágenes Android.',
      en: 'Carbon architectural illustration of read-only Android forensic image analysis and indexing.',
    },
    role: {
      es: 'Análisis e indexación Android · Informática Forense',
      en: 'Android Analysis & Indexing · Digital Forensics',
    },
    description: {
      es: 'Herramienta en Python para análisis forense e indexación FTS5 en modo de solo lectura sobre imágenes RAW (.img, .dd, .raw), extracciones y contenedores Android (.ufdr, .ab, .tar, .zip). Calcula hashes SHA-256/SHA-1/MD5, ejecuta carving documental, genera informes interactivos y registra cadena de custodia autenticada (custody.jsonl).',
      en: 'Python tool for read-only forensic analysis and FTS5 indexing across RAW images (.img, .dd, .raw), directory extractions, and Android containers (.ufdr, .ab, .tar, .zip). Computes SHA-256/SHA-1/MD5 hashes, runs document carving, generates interactive reports, and records an authenticated chain of custody (custody.jsonl).',
    },
    focus: {
      es: ['Python', 'Forense Android', 'Solo lectura', 'Índice FTS5', 'SHA-256'],
      en: ['Python', 'Android forensics', 'Read-only', 'FTS5 index', 'SHA-256'],
    },
  },
  {
    name: 'JullForensics',
    repoSlug: 'julljoll/JullForensics',
    url: 'https://github.com/julljoll/JullForensics',
    gitUrl: 'https://github.com/julljoll/JullForensics.git',
    coverImage: '/assets/projects/jullforensics.webp',
    coverAlt: {
      es: 'Ilustración isométrica Carbon de extracción lógica móvil en streaming con firma Ed25519 y verificación SHA-256.',
      en: 'Carbon isometric illustration of streaming mobile logical extraction with Ed25519 signing and SHA-256 verification.',
    },
    role: {
      es: 'Extracción lógica móvil · Evidencia Digital Inalterable',
      en: 'Mobile Logical Extraction · Tamper-Evident Digital Evidence',
    },
    description: {
      es: 'Estación forense en Python (PySide6) para extracción lógica en streaming de dispositivos Android sobre Kali Linux, alineada con ISO/IEC 27037, 27041, 27042, 27043 y 17025. Empaqueta contenedores JF-TAR en una sola pasada, adquiere capturas directo a RAM, encadena registros con HMAC-SHA256, firma manifiestos con Ed25519 e incluye verificación CLI cero-confianza.',
      en: 'Python (PySide6) forensic workstation for streaming logical extraction of Android devices on Kali Linux, aligned with ISO/IEC 27037, 27041, 27042, 27043, and 17025. Packages JF-TAR containers in a single pass, captures screenshots straight to RAM, chains logs with HMAC-SHA256, signs manifests with Ed25519, and provides zero-trust CLI verification.',
    },
    focus: {
      es: ['Python · PySide6', 'Extracción Android', 'Ed25519 · HMAC-SHA256', 'ISO/IEC 27037'],
      en: ['Python · PySide6', 'Android extraction', 'Ed25519 · HMAC-SHA256', 'ISO/IEC 27037'],
    },
  },
  {
    name: 'JullAssist',
    repoSlug: 'julljoll/JullAssist',
    url: 'https://github.com/julljoll/JullAssist',
    gitUrl: 'https://github.com/julljoll/JullAssist.git',
    coverImage: '/assets/projects/jullassist.webp',
    coverAlt: {
      es: 'Ilustración Carbon de interfaz jurídica asistida por IA explicable conectando consultas con fuentes verificadas.',
      en: 'Carbon illustration of an Explainable AI legal interface linking queries to verified regulatory sources.',
    },
    role: {
      es: 'Asistente Jurídico y Compliance · Interfaces XAI con IBM AI',
      en: 'Legal & Compliance Assistant · IBM AI Explainable Interfaces',
    },
    description: {
      es: 'Asistente de inteligencia artificial gobernada para LegalTech, Compliance Office y apoyo pericial diseñado bajo Enterprise Design Thinking y tecnología IBM. Conecta consultas técnico-jurídicas con repositorios normativos locales mediante recuperación aumentada (Legal-RAG) e interfaces explicables (XAI) que trazan cada respuesta hasta su fuente exacta.',
      en: 'Governed AI assistant for LegalTech, Compliance Office, and forensic support designed with Enterprise Design Thinking and IBM technology. Connects technical-legal queries to local regulatory repositories using retrieval-augmented generation (Legal-RAG) and explainable interfaces (XAI) tracing every response to its exact source.',
    },
    focus: {
      es: ['LegalTech UX/UI', 'IBM AI', 'Explainable AI (XAI)', 'Compliance Office'],
      en: ['LegalTech UX/UI', 'IBM AI', 'Explainable AI (XAI)', 'Compliance Office'],
    },
  },
  {
    name: 'JullEditor',
    repoSlug: 'julljoll/JullEditor',
    url: 'https://github.com/julljoll/JullEditor',
    gitUrl: 'https://github.com/julljoll/JullEditor.git',
    coverImage: '/assets/projects/julleditor.webp',
    coverAlt: {
      es: 'Ilustración isométrica Carbon de estación editorial jurídica local con verificación determinista de citas y hashes.',
      en: 'Carbon isometric illustration of a local legal editorial workstation with deterministic citation and hash verification.',
    },
    role: {
      es: 'Estación Jurídica, Forense y Editorial · IBM Granite & Docling',
      en: 'Legal, Forensic & Editorial Workstation · IBM Granite & Docling',
    },
    description: {
      es: 'Estación de trabajo local construida sobre BeeAI Framework, IBM Granite 4.2 (vía Ollama) y corpus normativo procesado con Docling (OpenRAG / BM25 air-gapped). Separa hechos de redacción: herramientas deterministas en Python calculan hashes (SHA-256, SHA-512), metadatos y auditan citas, artículos y Gacetas Oficiales antes de validar cada documento.',
      en: 'Local workstation built on BeeAI Framework, IBM Granite 4.2 (via Ollama), and a Docling-processed regulatory corpus (OpenRAG / air-gapped BM25). Separates facts from drafting: deterministic Python tools compute SHA-256/SHA-512 hashes and metadata while auditing citations, statutory articles, and official gazettes prior to document sign-off.',
    },
    focus: {
      es: ['IBM Granite 4.2', 'BeeAI · Docling', 'Anti-alucinación', 'On-Premise'],
      en: ['IBM Granite 4.2', 'BeeAI · Docling', 'Anti-hallucination', 'On-Premise'],
    },
  },
  {
    name: 'SHA256.US · Portal & Ecosistema',
    repoSlug: 'julljoll/sha256.us',
    url: 'https://github.com/julljoll/sha256.us',
    gitUrl: 'https://github.com/julljoll/sha256.us.git',
    coverImage: '/assets/projects/sha256us.webp',
    coverAlt: {
      es: 'Ilustración isométrica Carbon del ecosistema SHA256.US de informática forense e integridad de evidencia digital.',
      en: 'Carbon isometric illustration of the SHA256.US digital forensics and digital evidence integrity ecosystem.',
    },
    role: {
      es: 'Portal Oficial · Informática Forense y Evidencia Digital',
      en: 'Official Portal · Digital Forensics & Digital Evidence',
    },
    description: {
      es: 'Repositorio oficial del portal y ecosistema digital de SHA256.US. Articula las interfaces públicas de orientación técnico-jurídica, verificación de integridad criptográfica SHA-256, preservación de evidencia digital, cadena de custodia y acceso unificado a las herramientas forenses y de cumplimiento de la firma.',
      en: 'Official repository for the SHA256.US portal and digital ecosystem. Unifies public technical-legal guidance interfaces, SHA-256 cryptographic integrity verification, digital evidence preservation, chain of custody, and direct access to the firm’s forensic and compliance tooling.',
    },
    focus: {
      es: ['SHA256.US', 'Informática forense', 'Evidencia digital', 'UX/UI Carbon'],
      en: ['SHA256.US', 'Digital forensics', 'Digital evidence', 'Carbon UX/UI'],
    },
  },
];
