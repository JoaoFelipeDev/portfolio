import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spotlight } from "@/components/ui/spotlight";
import { TextReveal } from "@/components/ui/text-reveal";
import { WordRotate } from "@/components/ui/word-rotate";
import {
  AnimatedSpan,
  Terminal,
  TypingAnimation,
} from "@/components/ui/terminal";
import { profile } from "@/content/portfolio";
import { springSoft } from "@/lib/motion";

const ROTATE_WORDS = ["Full-Stack", "Mobile", "IA", "Integrações"] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [spotlightOn, setSpotlightOn] = useState(false);

  const mouseX = useMotionValue(0.55);
  const mouseY = useMotionValue(0.35);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 28, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 28, mass: 0.6 });
  const spotlightLeft = useTransform(smoothX, (v) => `${v * 100}%`);
  const spotlightTop = useTransform(smoothY, (v) => `${v * 100}%`);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.55]);
  const blur = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const filter = useTransform(blur, (v) => (v < 0.15 ? "none" : `blur(${v}px)`));
  const scrollMotionStyle = spotlightOn
    ? { scale, opacity, filter }
    : undefined;

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    );
    const sync = () => setSpotlightOn(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!spotlightOn || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    mouseX.set((event.clientX - rect.left) / rect.width);
    mouseY.set((event.clientY - rect.top) / rect.height);
  };

  return (
    <motion.section
      id="inicio"
      ref={sectionRef}
      className="page-container hero-section"
      style={scrollMotionStyle}
      onPointerMove={onPointerMove}
    >
      {spotlightOn && (
        <motion.div
          className="hero-aceternity-spotlight"
          aria-hidden="true"
          style={{ left: spotlightLeft, top: spotlightTop }}
        >
          <Spotlight
            fill="#D99B56"
            className="-top-40 left-1/2 h-[180%] w-[160%] -translate-x-1/2 opacity-100 md:-top-28"
          />
        </motion.div>
      )}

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
          <Terminal className="hero-terminal">
            <TypingAnimation className="text-[#D99B56]">$ whoami</TypingAnimation>
            <AnimatedSpan className="text-muted-foreground">
              {">"} joao-felipe — full-stack & mobile
            </AnimatedSpan>
            <TypingAnimation className="text-[#D99B56]">$ npm run build</TypingAnimation>
            <AnimatedSpan className="text-[#D99B56]">
              {">"} ✓ 7 anos de produção
            </AnimatedSpan>
            <TypingAnimation className="text-[#D99B56]">$ vercel deploy</TypingAnimation>
            <AnimatedSpan className="text-[#D99B56]">
              {">"} ✓ deploy ativo
            </AnimatedSpan>
          </Terminal>
        </div>
      </div>

      <motion.a
        href="#projetos"
        className="hero-scroll"
        animate={
          spotlightOn
            ? { y: [0, 6, 0] }
            : { y: 0 }
        }
        transition={
          spotlightOn
            ? { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0 }
        }
      >
        <span>CONTINUE EXPLORANDO</span>
        <ArrowDown size={15} />
      </motion.a>
    </motion.section>
  );
}
