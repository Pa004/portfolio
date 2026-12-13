import {
  EducationItemData,
  ProfessionalCredential,
  Project,
  Skill,
} from "@/types";

export const projects: Project[] = [
  {
    id: "summer-dent",
    name: "Summer Dent",
    description: {
      en: "Full Stack dental clinic management system in production. Handles patients, appointments, treatments, inventory and finance modules.",
      es: "Sistema de gestión odontológica Full Stack en producción. Módulos de pacientes, citas, tratamientos, inventario y finanzas.",
    },
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Supabase"],
    liveUrl: "https://aplicacion-summer-dent.vercel.app/login",
    featured: true,
    status: "live",
    imageUrl: "/projects/summer-dent-logo.png",
    evidence: {
      title: { en: "Implementation brief", es: "Ficha técnica" },
      facts: [
        {
          label: { en: "Context", es: "Contexto" },
          value: { en: "Dental-clinic operations", es: "Operación de una clínica odontológica" },
        },
        {
          label: { en: "Responsibility", es: "Responsabilidad" },
          value: { en: "Maintain a production system", es: "Mantener un sistema en producción" },
        },
        {
          label: { en: "Workflows", es: "Flujos" },
          value: {
            en: "Patients, appointments, treatments, inventory and finance",
            es: "Pacientes, citas, tratamientos, inventario y finanzas",
          },
        },
        {
          label: { en: "Stack", es: "Stack" },
          value: { en: "React, Node.js, Express, PostgreSQL and Supabase", es: "React, Node.js, Express, PostgreSQL y Supabase" },
        },
      ],
    },
  },
  {
    id: "scikick",
    name: "SciKick",
    description: {
      en: "Live football analytics: per-team Dixon-Coles blended with a LightGBM ensemble, bookmaker value check and scorer view. React + FastAPI on Cloudflare.",
      es: "Analítica de fútbol en vivo: Dixon-Coles por equipo combinado con ensemble LightGBM, value check contra bookmakers y vista de goleadores. React + FastAPI en Cloudflare.",
    },
    tags: ["React", "TypeScript", "FastAPI", "LightGBM", "Python"],
    liveUrl: "https://scikick.pages.dev",
    repoUrl: "https://github.com/Pa004/scikick",
    featured: true,
    status: "live",
    imageUrl: "/projects/scikick.png",
    evidence: {
      title: { en: "Implementation brief", es: "Ficha técnica" },
      facts: [
        {
          label: { en: "Method", es: "Método" },
          value: { en: "Dixon-Coles blended with a LightGBM ensemble", es: "Dixon-Coles combinado con un ensemble LightGBM" },
        },
        {
          label: { en: "Testing", es: "Pruebas" },
          value: { en: "600 automated tests (374 backend, 226 frontend)", es: "600 pruebas automatizadas (374 backend, 226 frontend)" },
        },
        {
          label: { en: "Deployment", es: "Despliegue" },
          value: { en: "React + FastAPI on Cloudflare Pages", es: "React + FastAPI en Cloudflare Pages" },
        },
      ],
    },
  },
  {
    id: "eventual",
    name: "Eventual",
    description: {
      en: "Event management system built solo end to end: 13/13 requirements, 137 passing tests, RBAC for 4 roles and a complete finance module.",
      es: "Sistema de gestión de eventos construido en solitario de punta a punta: 13/13 requisitos, 137 pruebas en verde, RBAC para 4 roles y módulo financiero completo.",
    },
    tags: ["Flutter", "Node.js", "Express", "Supabase", "BLoC"],
    repoUrl: "https://github.com/Pa004/Eventual",
    featured: true,
    status: "repository",
    imageUrl: "/projects/eventual.png",
    evidence: {
      title: { en: "Implementation brief", es: "Ficha técnica" },
      facts: [
        {
          label: { en: "Scope", es: "Alcance" },
          value: { en: "13/13 requirements, built solo end to end", es: "13/13 requisitos, construido en solitario de punta a punta" },
        },
        {
          label: { en: "Testing", es: "Pruebas" },
          value: { en: "137 passing tests", es: "137 pruebas en verde" },
        },
        {
          label: { en: "Access control", es: "Control de acceso" },
          value: { en: "RBAC for 4 roles", es: "RBAC para 4 roles" },
        },
      ],
    },
  },
  {
    id: "roomify",
    name: "Roomify",
    description: {
      en: "AI-powered architectural visualization platform that transforms 2D floor plans into realistic rendered spaces. Deployed on Puter; a Puter account is required to access it.",
      es: "Plataforma de visualización arquitectónica con IA que transforma planos 2D en espacios renderizados realistas. Desplegada en Puter; requiere una cuenta de Puter para acceder.",
    },
    tags: ["React 19", "TypeScript", "Tailwind", "Docker", "Puter"],
    liveUrl: "https://puter.com/app/roomify-eqqi",
    liveAction: { en: "Open in Puter", es: "Abrir en Puter" },
    repoUrl: "https://github.com/Pa004/roomify",
    featured: true,
    status: "deployed",
    imageUrl: "/projects/roomify.png",
    evidence: {
      title: { en: "Implementation brief", es: "Ficha técnica" },
      facts: [
        {
          label: { en: "Input", es: "Entrada" },
          value: { en: "2D floor plans", es: "Planos 2D" },
        },
        {
          label: { en: "Output", es: "Salida" },
          value: { en: "AI-rendered realistic spaces", es: "Espacios realistas renderizados con IA" },
        },
        {
          label: { en: "Access", es: "Acceso" },
          value: { en: "Deployed on Puter; account required", es: "Desplegado en Puter; requiere cuenta" },
        },
      ],
    },
  },
  {
    id: "chatcito",
    name: "Chatcito",
    description: {
      en: "Real-time Flutter chat with Firebase: secure auth, private messaging, FCM push notifications, Riverpod and Material 3.",
      es: "Chat Flutter en tiempo real con Firebase: autenticación segura, mensajería privada, push con FCM, Riverpod y Material 3.",
    },
    tags: ["Flutter", "Dart", "Firebase", "Riverpod"],
    repoUrl: "https://github.com/Pa004/chatcito",
    featured: false,
    status: "repository",
    imageUrl: "/projects/chatcito.svg",
    evidence: {
      title: { en: "Implementation brief", es: "Ficha técnica" },
      facts: [
        {
          label: { en: "Authentication", es: "Autenticación" },
          value: { en: "Firebase Authentication", es: "Firebase Authentication" },
        },
        {
          label: { en: "Messaging", es: "Mensajería" },
          value: { en: "Private chat with FCM push notifications", es: "Chat privado con notificaciones push FCM" },
        },
        {
          label: { en: "State & UI", es: "Estado e UI" },
          value: { en: "Riverpod and Material 3", es: "Riverpod y Material 3" },
        },
      ],
    },
  },
  {
    id: "sentinel",
    name: "Sentinel",
    description: {
      en: "Architecture erosion detector: 8 rules over tree-sitter dependency graphs, violation origins and regression tracking across git history.",
      es: "Detector de erosión de arquitectura: 8 reglas sobre grafos de dependencias tree-sitter, origen de violaciones y regresión en el historial git.",
    },
    tags: ["Python", "React", "FastAPI", "tree-sitter"],
    liveUrl: "https://sentinel-zxr.pages.dev",
    repoUrl: "https://github.com/Pa004/sentinel",
    featured: false,
    status: "live",
    imageUrl: "/projects/sentinel.svg",
    evidence: {
      title: { en: "How Sentinel finds erosion", es: "Cómo Sentinel detecta erosión" },
      steps: [
        { en: "Repository source", es: "Código fuente del repositorio" },
        { en: "tree-sitter dependency graph", es: "Grafo de dependencias con tree-sitter" },
        { en: "8 rules, violation origins and Git regression tracking", es: "8 reglas, origen de violaciones y seguimiento de regresión en Git" },
      ],
    },
  },
  {
    id: "e2e-apis",
    name: "e2e-APIs",
    description: {
      en: "Automated API and UI testing suite with Cypress and TypeScript: Page Object Model, custom commands, Mochawesome reports and GitHub Actions CI.",
      es: "Suite de testing automatizado de APIs y UI con Cypress y TypeScript: Page Object Model, comandos custom, reportes Mochawesome y CI con GitHub Actions.",
    },
    tags: ["Cypress", "TypeScript", "GitHub Actions", "Mochawesome"],
    repoUrl: "https://github.com/Pa004/e2e-APIs",
    featured: false,
    status: "repository",
    imageUrl: "/projects/e2e-apis.svg",
    evidence: {
      title: { en: "Implementation brief", es: "Ficha técnica" },
      facts: [
        {
          label: { en: "Coverage", es: "Cobertura" },
          value: { en: "Automated API and UI tests", es: "Pruebas automatizadas de APIs y UI" },
        },
        {
          label: { en: "Pattern", es: "Patrón" },
          value: { en: "Page Object Model and custom commands", es: "Page Object Model y comandos custom" },
        },
        {
          label: { en: "CI & reporting", es: "CI y reportes" },
          value: { en: "GitHub Actions with Mochawesome reports", es: "GitHub Actions con reportes Mochawesome" },
        },
      ],
    },
  },
];

export const skills: Skill[] = [
  {
    category: { en: "Frontend", es: "Frontend" },
    icon: "layout",
    items: ["React", "TypeScript", "JavaScript", "Next.js", "Tailwind CSS", "Vite"],
    note: {
      en: "Interfaces for clinic staff and live analytics dashboards.",
      es: "Interfaces para personal de clínicas y dashboards de analítica en vivo.",
    },
    color: "blue",
  },
  {
    category: { en: "Backend & Data", es: "Backend y datos" },
    icon: "server",
    items: ["Node.js", "Express.js", "Python", "FastAPI", "PostgreSQL", "Supabase"],
    note: {
      en: "REST APIs, authentication and PostgreSQL-backed services.",
      es: "APIs REST, autenticación y servicios con PostgreSQL.",
    },
    color: "cyan",
  },
  {
    category: { en: "Applied AI", es: "IA aplicada" },
    icon: "brain",
    items: ["OpenAI API", "Embeddings", "LightGBM", "NLP"],
    note: {
      en: "Applied in embeddings, semantic search and football prediction models.",
      es: "Aplicado en embeddings, búsqueda semántica y modelos de predicción de fútbol.",
    },
    color: "purple",
  },
  {
    category: { en: "Mobile", es: "Mobile" },
    icon: "device-mobile",
    items: ["Flutter", "Dart", "Firebase", "BLoC", "Riverpod", "MVVM", "Clean Architecture"],
    note: {
      en: "Shipped chat and event apps with Firebase and structured state.",
      es: "Apps de chat y eventos con Firebase y estado estructurado.",
    },
    color: "cyan",
  },
  {
    category: { en: "Tools & DevOps", es: "Herramientas y DevOps" },
    icon: "tools",
    items: ["Git", "Docker", "Vercel", "Render", "GitHub Actions", "Cloudflare"],
    note: {
      en: "Containerized builds and deployments across Vercel and Cloudflare.",
      es: "Builds containerizados y despliegues en Vercel y Cloudflare.",
    },
    color: "gray",
  },
  {
    category: { en: "Testing & Quality", es: "Testing y calidad" },
    icon: "code",
    items: ["Cypress", "Jest", "Postman", "Mochawesome"],
    note: {
      en: "600 automated tests on SciKick and 137 on Eventual, with CI reporting.",
      es: "600 pruebas automatizadas en SciKick y 137 en Eventual, con reportes en CI.",
    },
    color: "blue",
  },
];

export const educationItems: EducationItemData[] = [
  {
    id: "espe",
    type: "degree",
    institution: "Universidad de las Fuerzas Armadas — ESPE",
    degree: {
      en: "Bachelor's in Software Engineering",
      es: "Ingeniería de Software",
    },
    period: "2022 — Present",
    location: "Sangolquí, Ecuador",
    description: {
      en: "Studying software architecture, design patterns, databases, AI, and full stack development. Interests include scientific research, with profiles on ORCID and ResearchGate.",
      es: "Estudio de arquitectura de software, patrones de diseño, bases de datos, IA y desarrollo full stack. Tengo interés en investigación científica y perfiles en ORCID y ResearchGate.",
    },
    tags: [
      "Software Architecture",
      "Design Patterns",
      "AI",
      "Databases",
      "Full Stack",
    ],
    links: [
      {
        label: "ORCID",
        url: "https://orcid.org/0009-0000-6400-026X",
        color: "#a6ce39",
      },
      {
        label: "ResearchGate",
        url: "https://www.researchgate.net/profile/Pablo-Dominguez-21",
        color: "#00d0af",
      },
    ],
    accent: "blue",
    current: true,
  },
];

export const professionalCredentials: ProfessionalCredential[] = [
  {
    id: "datacamp-ai-engineer",
    title: {
      en: "AI Engineer for Developers Associate",
      es: "AI Engineer for Developers Associate",
    },
    shortTitle: { en: "AI Engineer Associate", es: "Asociado en Ingeniería de IA" },
    issuer: "DataCamp",
    type: { en: "Professional certificate", es: "Certificado profesional" },
    issued: "Jun 4, 2026",
    expires: "Jun 3, 2028",
    year: "2026",
    expiresYear: "2028",
    url: "https://www.datacamp.com/certificate/AIEDA0010543717785",
    imageUrls: ["/credentials/datacamp-ai.webp"],
  },
  {
    id: "datacamp-data-engineer",
    title: { en: "Data Engineer Certificate", es: "Certificado Data Engineer" },
    shortTitle: { en: "Data Engineer Certificate", es: "Certificado Data Engineer" },
    issuer: "DataCamp",
    type: { en: "Professional certificate", es: "Certificado profesional" },
    issued: "Jun 5, 2026",
    expires: "Jun 4, 2028",
    year: "2026",
    expiresYear: "2028",
    url: "https://www.datacamp.com/certificate/DE0015585598056",
    imageUrls: ["/credentials/datacamp-data.webp"],
  },
  {
    id: "github-professional",
    title: {
      en: "Career Essentials in GitHub Professional Certificate",
      es: "Career Essentials in GitHub Professional Certificate",
    },
    shortTitle: {
      en: "GitHub Professional Certificate",
      es: "Certificado Profesional de GitHub",
    },
    issuer: "GitHub + LinkedIn Learning",
    type: { en: "Professional certificate", es: "Certificado profesional" },
    issued: "Sep 6, 2026",
    year: "2026",
    url: "https://www.linkedin.com/learning/certificates/acc3562d4d053091ab8bddeb41df2f6306eae6df2140ce406de338a43476161e",
    imageUrls: ["/credentials/GitHub.png", "/credentials/Linkedin_Learning.png"],
  },
  {
    id: "microsoft-generative-ai",
    title: {
      en: "Career Essentials in Generative AI by Microsoft and LinkedIn",
      es: "Career Essentials in Generative AI by Microsoft and LinkedIn",
    },
    shortTitle: { en: "Generative AI Essentials", es: "Esenciales de IA Generativa" },
    issuer: "Microsoft + LinkedIn Learning",
    type: { en: "Professional certificate", es: "Certificado profesional" },
    issued: "Aug 24, 2026",
    year: "2026",
    url: "https://www.linkedin.com/learning/certificates/06777eac75f2b15da348de2778010f8101404089274d3903fcc96c6ee1569389",
    imageUrls: ["/credentials/Microsoft.png", "/credentials/Linkedin_Learning.png"],
    imageEmphasis: "second",
  },
  {
    id: "google-responsible-ai",
    title: {
      en: "Responsible AI: Applying AI Principles with Google Cloud",
      es: "Responsible AI: Applying AI Principles with Google Cloud",
    },
    shortTitle: {
      en: "Responsible AI with Google Cloud",
      es: "IA responsable con Google Cloud",
    },
    issuer: "Google Skills",
    type: { en: "Skill badge", es: "Insignia de habilidad" },
    issued: "Sep 2, 2026",
    year: "2026",
    url: "https://www.skills.google/public_profiles/4c6071bc-e4b3-4a79-9f28-6a6bca7fe407/badges/27545828",
    imageUrls: ["/credentials/google-skills.webp"],
  },
  {
    id: "cisco-cybersecurity",
    title: {
      en: "Introduction to Cybersecurity",
      es: "Introducción a la ciberseguridad",
    },
    shortTitle: {
      en: "Introduction to Cybersecurity",
      es: "Introducción a la ciberseguridad",
    },
    issuer: "Cisco",
    type: { en: "Foundational credential", es: "Credencial fundamental" },
    issued: "Aug 18, 2026",
    year: "2026",
    url: "https://www.credly.com/badges/b26b0766-8437-4e97-b3cd-325e1b61b2c9",
    imageUrls: ["/credentials/cisco.webp"],
  },
  {
    id: "google-analytics",
    title: {
      en: "Google Analytics Certification (2026)",
      es: "Google Analytics Certification (2026)",
    },
    shortTitle: { en: "Analytics Certification 2026", es: "Certificación de Analítica 2026" },
    issuer: "Google Skillshop",
    type: { en: "Professional certification", es: "Certificación profesional" },
    issued: "Sep 19, 2026",
    expires: "Sep 19, 2027",
    year: "2026",
    expiresYear: "2027",
    url: "https://skillshop.credential.net/c2afb935-afd0-4a25-9c74-d86a3e407743",
    imageUrls: ["/credentials/google-analytics.webp"],
  },
];

export const links = {
  github: "https://github.com/Pa004",
  linkedin: "https://www.linkedin.com/in/pabl004-dev",
  email: "pablodo004@gmail.com",
  researchgate: "https://www.researchgate.net/profile/Pablo-Dominguez-21",
  orcid: "https://orcid.org/0009-0000-6400-026X",
  summerdent: "https://aplicacion-summer-dent.vercel.app/login",
};
