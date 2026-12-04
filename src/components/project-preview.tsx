import { Building2, Smartphone, Workflow } from "lucide-react";
import type { Project } from "@/content/portfolio";

const previews = {
  portal: {
    icon: Building2,
    eyebrow: "SISTEMAS CORPORATIVOS",
    title: "Web & APIs",
    subtitle: "Fluxos B2B integrados de ponta a ponta",
    tags: ["REST · SOAP", "SAML SSO"],
  },
  automation: {
    icon: Workflow,
    eyebrow: "AUTOMAÇÃO OPERACIONAL",
    title: "Eventos & Integrações",
    subtitle: "Processos assíncronos, resilientes e desacoplados",
    tags: ["FILAS", "TEMPO REAL"],
  },
  mobile: {
    icon: Smartphone,
    eyebrow: "ENGENHARIA MOBILE",
    title: "Flutter Multiplataforma",
    subtitle: "Aplicativos reativos, testáveis e sustentáveis",
    tags: ["BLoC · GetX", "CLEAN ARCHITECTURE"],
  },
} as const;

// Ilustrações conceituais de projetos reais; não reproduzem telas ou dados internos.
export function ProjectPreview({ kind }: { kind: Project["icon"] }) {
  const preview = previews[kind];
  const Icon = preview.icon;

  return (
    <div className={`project-stage project-stage-${kind}`} aria-label={`Ilustração conceitual: ${preview.title}`} role="img">
      <div className="project-visual">
        <div className="project-visual-header"><span>{preview.eyebrow}</span><span>JF.</span></div>
        <div className="project-symbol"><Icon strokeWidth={1.1} aria-hidden="true" /></div>
        <div className="project-visual-copy">
          <strong>{preview.title}</strong>
          <p>{preview.subtitle}</p>
          <div>{preview.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        </div>
      </div>
    </div>
  );
}
