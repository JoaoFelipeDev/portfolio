import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Blocks, BriefcaseBusiness, Code2, Github, GraduationCap, Linkedin, Mail, MapPin, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { HeroSection } from "@/components/hero-section";
import { ProjectPreview } from "@/components/project-preview";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { profile, projects, about, experiences, education, type Project, type ProjectCategory } from "@/content/portfolio";

type ProjectFilter = "todos" | ProjectCategory;

const PROJECT_FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "mobile", label: "Mobile" },
  { id: "backend", label: "Backend" },
  { id: "produto", label: "Produto" },
  { id: "integracao", label: "Integração" },
];

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "João Felipe — Desenvolvedor Full-Stack & Mobile" },
    { name: "description", content: "Portfólio de João Felipe: 7 anos de experiência com Flutter, Node.js, TypeScript, React e arquitetura de software." },
    { property: "og:title", content: "João Felipe — Desenvolvedor Full-Stack & Mobile" },
    { property: "og:description", content: "Conheça os projetos, as experiências e as tecnologias de João Felipe e entre em contato." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const navigation = [{ id: "inicio", label: "Início" }, { id: "projetos", label: "Projetos" }, { id: "sobre", label: "Sobre" }, { id: "contato", label: "Contato" }];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [missingRepoOpen, setMissingRepoOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>("todos");

  const filterCounts = useMemo(() => {
    const counts: Record<ProjectFilter, number> = {
      todos: projects.length,
      mobile: 0,
      backend: 0,
      produto: 0,
      integracao: 0,
    };
    for (const project of projects) counts[project.category] += 1;
    return counts;
  }, []);

  const visibleProjects = useMemo(
    () =>
      projectFilter === "todos"
        ? projects
        : projects.filter((project) => project.category === projectFilter),
    [projectFilter],
  );

  const openProjectRepo = (project: Project) => {
    if (project.repoUrl) {
      window.open(project.repoUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setMissingRepoOpen(true);
  };

  useEffect(() => {
    document.documentElement.classList.add("js");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    const sections = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActiveSection(entry.target.id); });
    }, { rootMargin: "-20% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(el => sections.observe(el));
    return () => { observer.disconnect(); sections.disconnect(); document.documentElement.classList.remove("js"); };
  }, []);

  return <>
    <a href="#conteudo" className="skip-link">Ir para o conteúdo</a>
    <header className="site-header">
      <div className="page-container header-inner">
        <a href="#inicio" className="brand" aria-label="João Felipe — início">
          <img className="brand-logo" src="/logo-jf.jpg" alt="" width={112} height={112} decoding="async" />
          <span className="brand-name">João Felipe</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">{navigation.map(item => <a className={`nav-link ${activeSection === item.id ? "nav-active" : ""}`} href={`#${item.id}`} key={item.id}>{item.label}</a>)}</nav>
        <div className="flex items-center justify-end gap-2">
          <Button variant="ghost" size="icon" asChild><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub de João Felipe" title="GitHub"><Github /></a></Button>
          <Button variant="ghost" size="icon" asChild><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de João Felipe" title="LinkedIn"><Linkedin /></a></Button>
          <Button className="md:hidden" variant="ghost" size="icon" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation">{menuOpen ? <X /> : <Menu />}</Button>
        </div>
      </div>
      {menuOpen && <nav id="mobile-navigation" className="mobile-nav page-container" aria-label="Navegação móvel">{navigation.map(item => <a href={`#${item.id}`} onClick={() => setMenuOpen(false)} key={item.id}>{item.label}<ArrowUpRight size={18} /></a>)}</nav>}
    </header>
    <main id="conteudo">
      <HeroSection />

      <section id="projetos" className="section-block page-container">
        <div className="section-heading reveal"><div><p className="section-label"><span>01 /</span> PROJETOS</p><h2 className="font-display">Do código à experiência<span className="text-primary">.</span></h2></div><span className="section-side-note">Repositórios públicos no GitHub <ArrowDownRight size={20} /></span></div>
        <div className="project-filters reveal" role="tablist" aria-label="Filtrar projetos">
          {PROJECT_FILTERS.map((filter) => {
            const active = projectFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`project-filter ${active ? "is-active" : ""}`}
                onClick={() => setProjectFilter(filter.id)}
              >
                <span>{filter.label} ({filterCounts[filter.id]})</span>
                {active && (
                  <motion.span
                    layoutId="underline"
                    className="project-filter-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>
        <div className="projects-grid">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                layout
                className={`project-card reveal${project.featured ? " project-card--featured" : ""}`}
                key={project.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                <button className="project-image-button" aria-label={`Abrir ${project.title} no GitHub`} onClick={() => openProjectRepo(project)}>
                  {project.image ? <img className="project-real-image" src={project.image} alt={`Captura de tela autorizada de ${project.title}`} loading="lazy" /> : <ProjectPreview kind={project.icon} />}
                  <span className="project-example-label">{project.image ? "CAPTURA" : "ILUSTRAÇÃO CONCEITUAL"}</span><span className="project-image-arrow"><ArrowUpRight size={22} /></span>
                </button>
                <div className="project-title-row"><h3>{project.title}</h3><span>0{index + 1}</span></div>
                <div className="project-meta"><span>{project.company}</span><span>{project.period}</span></div>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">{project.tech.map(tech => <span key={tech}>{tech}</span>)}</div>
                <div className="project-links">
                  <Button variant="link" className="h-auto p-0" onClick={() => setSelectedProject(project)}>Ver detalhes <ArrowUpRight /></Button>
                  {project.repoUrl ? (
                    <a className="project-repo-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer"><Github /> GitHub</a>
                  ) : (
                    <button type="button" className="project-repo-link" onClick={() => setMissingRepoOpen(true)}><BriefcaseBusiness /> Código privado</button>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </section>

      <section id="sobre" className="section-block about-section">
        <div className="page-container about-grid reveal">
          <div><p className="section-label"><span>02 /</span> SOBRE MIM</p><h2 className="font-display">Além das<br />linhas de código<span className="text-primary">.</span></h2><Blocks className="about-icon" strokeWidth={1} aria-hidden="true" /></div>
          <div className="about-copy">
            <h3>Prazer, João Felipe.</h3>
            {about.paragraphs.map(p => <p key={p}>{p}</p>)}
            <div className="about-interests"><span>ÁREAS DE INTERESSE</span><p>{about.interests.join(" / ")}</p></div>
            <div className="career-header"><BriefcaseBusiness size={16} /><span>EXPERIÊNCIA PROFISSIONAL</span></div>
            <div className="career-list">{experiences.map(item => <div className="career-item" key={`${item.company}-${item.period}`}><div><strong>{item.role}</strong><span>{item.company} · {item.location}</span></div><span>{item.period}</span></div>)}</div>
            <div className="education-line"><GraduationCap size={20} /><div><strong>{education.course}</strong><span>{education.school} · {education.period}</span></div></div>
            <div className="tech-header"><Code2 size={16} /><span>TECNOLOGIAS & FERRAMENTAS</span></div>
            <div className="technology-list">{about.technologies.map((tech, index) => <span key={`${tech}-${index}`}>{tech}</span>)}</div>
          </div>
        </div>
      </section>

      <section id="contato" className="section-block page-container contact-section reveal">
        <div className="section-label"><span>03 /</span> CONTATO</div>
        <div className="contact-heading"><h2 className="font-display">Vamos construir<br />algo <span className="text-primary">juntos?</span></h2><a href={`mailto:${profile.email}`} className="contact-arrow" aria-label="Enviar e-mail para João Felipe"><ArrowUpRight strokeWidth={1} /></a></div>
        <div className="contact-bottom">
          <div><p className="text-muted-foreground">Tem uma ideia ou um projeto em mente?</p><a className="email-link link-underline" href={`mailto:${profile.email}`}><Mail size={19} />{profile.email}<ArrowUpRight size={19} /></a><p className="contact-location"><MapPin size={14} />{profile.location}</p></div>
          <div className="contact-socials"><Button variant="ghost" asChild><a href={profile.github} target="_blank" rel="noopener noreferrer"><Github /> GitHub <ArrowUpRight /></a></Button><Button variant="ghost" asChild><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin /> LinkedIn <ArrowUpRight /></a></Button><Button variant="ghost" asChild><a href={profile.whatsapp} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> WhatsApp <ArrowUpRight /></a></Button></div>
        </div>
      </section>
    </main>
    <footer className="page-container footer"><span>© 2026 João Felipe</span><span className="hidden sm:inline">Feito com intenção. Escrito em código.</span><a href="#inicio" className="link-underline">Voltar ao topo <ArrowUpRight size={14} /></a></footer>
    <Dialog open={selectedProject !== null} onOpenChange={open => { if (!open) setSelectedProject(null); }}>
      <DialogContent className="project-dialog">{selectedProject && <>
        <DialogTitle>{selectedProject.title}</DialogTitle>
        <DialogDescription>{selectedProject.company} · {selectedProject.period}. Ilustração conceitual, sem telas ou dados internos.</DialogDescription>
        <ProjectPreview kind={selectedProject.icon} />
        <p className="text-sm text-muted-foreground">{selectedProject.description}</p>
        <ul className="project-detail-list">{selectedProject.details.map(detail => <li key={detail}><ArrowUpRight size={15} />{detail}</li>)}</ul>
        <div className="project-tags">{selectedProject.tech.map(tech => <span key={tech}>{tech}</span>)}</div>
        {selectedProject.repoUrl ? (
          <Button variant="portfolio" className="mt-4 w-full sm:w-auto" asChild>
            <a href={selectedProject.repoUrl} target="_blank" rel="noopener noreferrer"><Github /> Abrir no GitHub <ArrowUpRight /></a>
          </Button>
        ) : (
          <Button variant="portfolioOutline" className="mt-4 w-full sm:w-auto" onClick={() => { setSelectedProject(null); setMissingRepoOpen(true); }}>
            Por que não há link?
          </Button>
        )}
      </>}</DialogContent>
    </Dialog>
    <Dialog open={missingRepoOpen} onOpenChange={setMissingRepoOpen}>
      <DialogContent className="project-dialog">
        <DialogTitle>Repositório indisponível</DialogTitle>
        <DialogDescription>
          Este projeto não tem um link público. O código pertence ao cliente ou ainda não foi publicado no GitHub.
        </DialogDescription>
        <p className="text-sm text-muted-foreground">
          Os demos e produtos abertos estão listados na seção Projetos e no perfil
          {" "}
          <a className="link-underline" href={profile.github} target="_blank" rel="noopener noreferrer">github.com/JoaoFelipeDev</a>.
        </p>
      </DialogContent>
    </Dialog>
  </>;
}
