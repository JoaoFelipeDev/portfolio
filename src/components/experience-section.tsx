import { GraduationCap } from "lucide-react";

import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";
import { education, experiences } from "@/content/portfolio";

function ExperienceCard({
  role,
  company,
  period,
  location,
  kind = "job",
}: {
  role: string;
  company: string;
  period: string;
  location?: string;
  kind?: "job" | "education";
}) {
  return (
    <>
      <div>
        <p className="experience-card-kicker">{kind === "education" ? "Formação" : "Experiência"}</p>
        <h4 className="experience-card-role">{role}</h4>
        <p className="experience-card-company">{company}</p>
      </div>
      <div className="experience-card-meta">
        <span>{period}</span>
        {location ? <span>{location}</span> : null}
        {kind === "education" ? <GraduationCap size={18} aria-hidden="true" /> : null}
      </div>
    </>
  );
}

const stickyContent = [
  ...experiences.map((item) => ({
    title: item.company,
    description: `${item.role} · ${item.location} · ${item.period}`,
    content: (
      <ExperienceCard
        role={item.role}
        company={item.company}
        period={item.period}
        location={item.location}
      />
    ),
  })),
  {
    title: education.school,
    description: `${education.course} · ${education.period}`,
    content: (
      <ExperienceCard
        role={education.course}
        company={education.school}
        period={education.period}
        kind="education"
      />
    ),
  },
];

export function ExperienceSection() {
  return (
    <section id="experiencia" className="section-block experience-section">
      <div className="page-container">
        <div className="section-heading reveal">
          <div>
            <p className="section-label">
              <span>03 /</span> EXPERIÊNCIA
            </p>
            <h2 className="font-display">
              Trajetória
              <br />
              profissional<span className="text-primary">.</span>
            </h2>
          </div>
        </div>

        <StickyScroll content={stickyContent} />
      </div>
    </section>
  );
}
