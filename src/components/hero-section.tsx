import { useEffect, useRef, useState } from "react";
import {
  m,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/ui/text-reveal";
import { WordRotate } from "@/components/ui/word-rotate";
import { HeroTerminal } from "@/components/hero-terminal";
import { profile } from "@/content/portfolio";
import { springSoft } from "@/lib/motion";

const ROTATE_WORDS = ["Full-Stack", "Mobile", "IA", "Integrações"] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [desktopMotion, setDesktopMotion] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.55]);
  const blur = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const filter = useTransform(blur, (v) => (v < 0.15 ? "none" : `blur(${v}px)`));
  const scrollMotionStyle = desktopMotion
    ? { scale, opacity, filter }
    : undefined;

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const sync = () => setDesktopMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const onMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!desktopMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    sectionRef.current.style.setProperty("--x", `${x}%`);
    sectionRef.current.style.setProperty("--y", `${y}%`);
  };

  const onMouseLeave = () => {
    if (!sectionRef.current) return;
    sectionRef.current.style.setProperty("--x", "58%");
    sectionRef.current.style.setProperty("--y", "36%");
  };

  return (
    <m.section
      id="inicio"
      ref={sectionRef}
      className="page-container hero-section"
      style={scrollMotionStyle}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {desktopMotion && <div className="hero-mouse-spotlight" aria-hidden="true" />}

      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-greeting">
            <span className="greeting-line" />
            {profile.greeting}
          </p>

          <h1 className="hero-title font-display">
            <span className="hero-rotate-row">
              <span className="hero-rotate-slot" aria-live="polite">
                <span className="hero-rotate-sizer" aria-hidden="true">
                  Integrações
                </span>
                <WordRotate
                  words={[...ROTATE_WORDS]}
                  duration={2000}
                  className="hero-rotate-word"
                  motionProps={{
                    initial: { opacity: 0, y: 14 },
                    animate: { opacity: 1, y: 0 },
                    exit: { opacity: 0, y: -14 },
                    transition: springSoft,
                  }}
                />
              </span>
              <span className="hero-title-static">.</span>
            </span>
            <br />
            <TextReveal variant="inline" className="hero-title-reveal">
              Criando experiências digitais.
            </TextReveal>
          </h1>

          <p className="hero-description">{profile.tagline}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button variant="portfolio" size="lg" asChild>
              <a href="#projetos">
                Ver projetos <ArrowDownRight />
              </a>
            </Button>
            <Button variant="portfolioOutline" size="lg" asChild>
              <a href="#contato">
                Entrar em contato <ArrowUpRight />
              </a>
            </Button>
          </div>

          <div className="hero-bottom">
            <Code2 size={16} />
            <span>{profile.role}</span>
          </div>
        </div>

        <div className="hero-terminal-wrap">
          <HeroTerminal />
        </div>
      </div>

      <m.a
        href="#projetos"
        className="hero-scroll"
        aria-label="Continuar explorando: ir para projetos"
        animate={desktopMotion ? { y: [0, 6, 0] } : { y: 0 }}
        transition={
          desktopMotion
            ? { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0 }
        }
      >
        <span>CONTINUE EXPLORANDO</span>
        <ArrowDown size={15} aria-hidden="true" />
      </m.a>
    </m.section>
  );
}
