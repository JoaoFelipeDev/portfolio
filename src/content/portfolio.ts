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
  github: "https://github.com/JoaoFelipeDev",
};

export const about = {
  paragraphs: [
    "Sou engenheiro de software Full-Stack e especialista mobile, com 7 anos de experiência na construção, arquitetura e sustentação de aplicações web e móveis de alta criticidade. Tenho mais de 4 anos de atuação contínua com Flutter e Dart, além de experiência com sistemas corporativos B2B de larga escala.",
    "Trabalho com integrações entre plataformas modernas e sistemas legados, mensageria assíncrona e automação de processos operacionais. Valorizo Clean Architecture, código testável e soluções escaláveis que tornam fluxos complexos mais simples e confiáveis.",
  ],
  interests: ["Arquitetura de software", "Aplicativos mobile", "Automação de processos"],
  technologies: ["Flutter", "Dart", "Node.js", "TypeScript", "React", "Angular", "MongoDB", "Redis", "Docker", "Jest", "Playwright", "PHP · Laravel"],
};

export type ProjectCategory = "mobile" | "backend" | "produto" | "integracao";

export type Project = {
  title: string;
  company: string;
  period: string;
  description: string;
  details: string[];
  tech: string[];
  icon: "portal" | "automation" | "mobile";
  category: ProjectCategory;
  featured?: boolean;
  image?: string; // URL de uma captura de tela autorizada
  repoUrl?: string; // repositório público no GitHub
};

export const projects: Project[] = [
  {
    title: "Field Ops",
    company: "Demo público",
    period: "2026",
    description: "App Flutter de vistorias de campo com Clean Architecture e BLoC — proxy público da disciplina usada em apps mobile de produção.",
    details: [
      "Camadas domain → data → presentation com get_it para injeção de dependências.",
      "Estado reativo com flutter_bloc, listagem por risco e conclusão de vistoria via eventos.",
      "Testes de use case e BLoC com bloc_test e mocktail.",
    ],
    tech: ["Flutter", "Dart", "BLoC", "Clean Architecture"],
    icon: "mobile",
    category: "mobile",
    repoUrl: "https://github.com/JoaoFelipeDev/flutter-field-ops",
  },
  {
    title: "Arca Event Pipeline",
    company: "Demo público",
    period: "2026",
    description: "Pipeline Node/TypeScript com Clean Architecture, TSyringe e filas — referência pública do tipo de serviço operacional descrito no currículo.",
    details: [
      "Ingestão HTTP de eventos com validação Zod e resposta 202 Accepted.",
      "Fila in-memory por padrão; BullMQ + Redis quando REDIS_URL está definido.",
      "Sem código, dados ou integrações de cliente — apenas a arquitetura sanitizada.",
    ],
    tech: ["Node.js", "TypeScript", "TSyringe", "BullMQ"],
    icon: "automation",
    category: "backend",
    repoUrl: "https://github.com/JoaoFelipeDev/arca-event-pipeline",
  },
  {
    title: "Torre Forte",
    company: "Produto",
    period: "2024 — 2025",
    description: "Sistema de gestão B2B em React/TypeScript com painéis operacionais e integração Supabase.",
    details: [
      "Fluxos de gestão e acompanhamento para operação B2B.",
      "Frontend em React/TypeScript com tipagem e componentes reutilizáveis.",
      "Backend e dados via Supabase.",
    ],
    tech: ["React", "TypeScript", "Supabase"],
    icon: "portal",
    category: "produto",
    featured: true,
    repoUrl: "https://github.com/JoaoFelipeDev/sistema_torre_forte",
  },
  {
    title: "JS Aromas",
    company: "Produto",
    period: "2024 — 2025",
    description: "E-commerce full-stack com checkout e pagamento via Mercado Pago.",
    details: [
      "Catálogo, carrinho e fluxo de compra ponta a ponta.",
      "Integração de pagamento com Mercado Pago.",
      "Stack web moderna em TypeScript.",
    ],
    tech: ["TypeScript", "React", "Mercado Pago"],
    icon: "portal",
    category: "produto",
    repoUrl: "https://github.com/JoaoFelipeDev/ja_aromaticas",
  },
  {
    title: "Webhook Box4Pets",
    company: "Integração",
    period: "2024",
    description: "Automação Shopify → Airtable: recebe webhooks e sincroniza pedidos/dados operacionais.",
    details: [
      "Endpoint de webhook com validação e tratamento de eventos Shopify.",
      "Persistência e organização operacional no Airtable.",
      "Foco em integração confiável e documentação clara de uso.",
    ],
    tech: ["Node.js", "Shopify", "Airtable"],
    icon: "automation",
    category: "integracao",
    repoUrl: "https://github.com/JoaoFelipeDev/webhook_box4pets",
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
