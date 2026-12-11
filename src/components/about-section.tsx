import { forwardRef, useRef, type ReactNode } from "react";
import { BriefcaseBusiness, GraduationCap } from "lucide-react";

import { AnimatedBeam } from "@/components/ui/animated-beam";
import { Marquee } from "@/components/ui/marquee";
import { NumberTicker } from "@/components/ui/number-ticker";
import { about, education, experiences, projects } from "@/content/portfolio";
import { cn } from "@/lib/utils";

const METRICS = [
  { value: 7, suffix: "", label: "anos de experiência" },
  { value: 4, suffix: "+", label: "anos com Flutter" },
  { value: projects.length, suffix: "", label: "projetos públicos" },
] as const;

const BeamNode = forwardRef<HTMLDivElement, { children: ReactNode; className?: string }>(
  function BeamNode({ children, className }, ref) {
    return (
      <div ref={ref} className={cn("about-beam-node", className)}>
        <span>{children}</span>
      </div>
    );
  },
);

function AboutIntegrationsBeam() {
  const containerRef = useRef<HTMLDivElement>(null);
  const flutterRef = useRef<HTMLDivElement>(null);
  const nodeRef = useRef<HTMLDivElement>(null);
  const supabaseRef = useRef<HTMLDivElement>(null);
  const mercadoRef = useRef<HTMLDivElement>(null);
  const shopifyRef = useRef<HTMLDivElement>(null);
  const airtableRef = useRef<HTMLDivElement>(null);

  const amber = "#D99B56";

  return (
    <div className="about-beam" ref={containerRef}>
      <div className="about-beam-rows">
        <div className="about-beam-row about-beam-row--center">
          <BeamNode ref={flutterRef}>Flutter</BeamNode>
        </div>
        <div className="about-beam-row about-beam-row--center">
          <BeamNode ref={nodeRef}>Node.js</BeamNode>
        </div>
        <div className="about-beam-row about-beam-row--center">
          <BeamNode ref={supabaseRef}>Supabase</BeamNode>
        </div>
        <div className="about-beam-row about-beam-row--targets">
          <BeamNode ref={mercadoRef} className="about-beam-node--sm">
            Mercado Pago
          </BeamNode>
          <BeamNode ref={shopifyRef} className="about-beam-node--sm">
            Shopify
          </BeamNode>
          <BeamNode ref={airtableRef} className="about-beam-node--sm">
            Airtable
          </BeamNode>
        </div>
      </div>

      <AnimatedBeam
        containerRef={containerRef}
        fromRef={flutterRef}
        toRef={nodeRef}
        curvature={0}
        pathColor="#3d2e1c"
        gradientStartColor={amber}
        gradientStopColor={amber}
        duration={3.2}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={nodeRef}
        toRef={supabaseRef}
        curvature={0}
        delay={0.15}
        pathColor="#3d2e1c"
        gradientStartColor={amber}
        gradientStopColor={amber}
        duration={3.2}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={supabaseRef}
        toRef={mercadoRef}
        curvature={48}
        delay={0.3}
        endYOffset={-4}
        pathColor="#3d2e1c"
        gradientStartColor={amber}
        gradientStopColor={amber}
        duration={3.4}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={supabaseRef}
        toRef={shopifyRef}
        curvature={18}
        delay={0.4}
        pathColor="#3d2e1c"
        gradientStartColor={amber}
        gradientStopColor={amber}
        duration={3.4}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={supabaseRef}
        toRef={airtableRef}
        curvature={48}
        delay={0.5}
        endYOffset={-4}
        reverse
        pathColor="#3d2e1c"
        gradientStartColor={amber}
        gradientStopColor={amber}
        duration={3.4}
      />
    </div>
  );
}

export function AboutSection() {
  return (
    <section id="sobre" className="section-block about-section">
      <div className="page-container">
        <div className="about-heading reveal">
          <p className="section-label">
            <span>02 /</span> SOBRE MIM
          </p>
          <h2 className="font-display">
            Além das
            <br />
            linhas de código<span className="text-primary">.</span>
          </h2>
        </div>

        <div className="about-bento reveal">
          <article className="about-bento-cell about-bento-intro">
            <h3>Prazer, João Felipe.</h3>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </article>

          <article className="about-bento-cell about-bento-metrics">
            <span className="about-bento-label">Números</span>
            <ul className="about-metrics">
              {METRICS.map((metric) => (
                <li key={metric.label}>
                  <p className="about-metric-value">
                    <NumberTicker value={metric.value} className="text-foreground" />
                    {metric.suffix}
                  </p>
                  <span>{metric.label}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="about-bento-cell about-bento-integrations">
            <span className="about-bento-label">Integrações</span>
            <AboutIntegrationsBeam />
          </article>

          <article className="about-bento-cell about-bento-stack">
            <span className="about-bento-label">Stack</span>
            <Marquee pauseOnHover className="about-marquee [--duration:28s]">
              {about.technologies.map((tech) => (
                <span key={tech} className="about-marquee-item">
                  {tech}
                </span>
              ))}
            </Marquee>
          </article>
        </div>

        <div className="about-career reveal">
          <div className="career-header">
            <BriefcaseBusiness size={16} />
            <span>EXPERIÊNCIA PROFISSIONAL</span>
          </div>
          <div className="career-list">
            {experiences.map((item) => (
              <div className="career-item" key={`${item.company}-${item.period}`}>
                <div>
                  <strong>{item.role}</strong>
                  <span>
                    {item.company} · {item.location}
                  </span>
                </div>
                <span>{item.period}</span>
              </div>
            ))}
          </div>
          <div className="education-line">
            <GraduationCap size={20} />
            <div>
              <strong>{education.course}</strong>
              <span>
                {education.school} · {education.period}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
