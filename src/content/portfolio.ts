// Edite aqui todos os textos, links e projetos do portfólio.
export const profile = {
  name: "João Felipe",
  fullName: "João Felipe Moisés Lúcio Ribeiro",
  greeting: "Olá, eu sou João Felipe",
  role: "Desenvolvedor Full-Stack & Especialista Mobile",
  tagline: "7 anos construindo aplicações web e móveis de alta criticidade, com arquitetura limpa, integrações confiáveis e foco em código escalável.",
  email: "joaofelipedev01@gmail.com",
  phone: "(12) 99255-3145",
  whatsapp: "https://wa.me/5512992553145",
  location: "Cruzeiro, SP",
  linkedin: "https://www.linkedin.com/in/jao-felipe-dev",
};

export const about = {
  paragraphs: [
    "Sou engenheiro de software Full-Stack e especialista mobile, com 7 anos de experiência na construção, arquitetura e sustentação de aplicações web e móveis de alta criticidade. Tenho mais de 4 anos de atuação contínua com Flutter e Dart, além de experiência com sistemas corporativos B2B de larga escala.",
    "Trabalho com integrações entre plataformas modernas e sistemas legados, mensageria assíncrona e automação de processos operacionais. Valorizo Clean Architecture, código testável e soluções escaláveis que tornam fluxos complexos mais simples e confiáveis.",
  ],
  interests: ["Arquitetura de software", "Aplicativos mobile", "Automação de processos"],
  technologies: ["Flutter", "Dart", "Node.js", "TypeScript", "React", "Angular", "MongoDB", "Redis", "Docker", "Jest", "Playwright", "PHP · Laravel"],
};

export type Project = {
  title: string;
  company: string;
  period: string;
  description: string;
  details: string[];
  tech: string[];
  icon: "portal" | "automation" | "mobile";
  image?: string; // URL de uma captura de tela autorizada
};

export const projects: Project[] = [
  {
    title: "Portal Corporativo B2B",
    company: "Oi Soluções",
    period: "2025 — atualmente",
    description: "Evolução de APIs REST modulares e interfaces para fluxos corporativos de autenticação, chamados, contratos, faturas e reparos.",
    details: [
      "APIs em Node.js, Restify e MongoDB Replica Set para fluxos essenciais do portal corporativo.",
      "Autenticação SAML SSO e integrações resilientes com sistemas legados via SOAP e REST.",
      "Interfaces modulares com React, Redux, React Query e Atomic Design, com otimização de bundle e code splitting.",
    ],
    tech: ["Node.js", "TypeScript", "React", "MongoDB"],
    icon: "portal",
  },
  {
    title: "Serviço Arca",
    company: "Oi Soluções",
    period: "2025 — atualmente",
    description: "Serviço em TypeScript para automação operacional, eventos em tempo real, relatórios e integrações com sistemas legados.",
    details: [
      "Arquitetura limpa e injeção de dependências com TSyringe para um serviço extensível e testável.",
      "MongoDB Change Streams, jobs agendados e rotinas de contingência para automação operacional.",
      "Processamento assíncrono com Redis e Bull, geração de relatórios e integrações SFTP/FTP por CLI.",
    ],
    tech: ["Clean Architecture", "TSyringe", "Redis", "Bull"],
    icon: "automation",
  },
  {
    title: "Aplicativos móveis multiplataforma",
    company: "Next Tecnologia",
    period: "2021 — 2025",
    description: "Desenvolvimento, publicação e sustentação de aplicativos em Flutter e Dart, com arquitetura limpa e gerência de estado reativa.",
    details: [
      "Liderança técnica no ciclo completo de engenharia mobile ao longo de mais de 4 anos de atuação contínua.",
      "Arquitetura limpa com BLoC e GetX para isolar regras de negócio e facilitar testes e manutenção.",
      "Plataformas web e painéis administrativos complementares com React, JavaScript, PHP e Sass.",
    ],
    tech: ["Flutter", "Dart", "BLoC", "GetX", "React"],
    icon: "mobile",
  },
];

export const experiences = [
  { role: "Desenvolvedor Full-Stack Sênior", company: "Oi Soluções", period: "08/2025 — atualmente", location: "Rio de Janeiro, RJ" },
  { role: "Especialista Mobile", company: "Next Tecnologia", period: "06/2021 — 08/2025", location: "Cruzeiro, SP" },
  { role: "Desenvolvedor Full-Stack", company: "BSN Tecnologia", period: "11/2021 — 08/2022", location: "Adamantina, SP" },
];

export const education = {
  course: "CST em Análise e Desenvolvimento de Sistemas",
  school: "Cruzeiro do Sul Virtual",
  period: "08/2025 — 07/2026",
};
