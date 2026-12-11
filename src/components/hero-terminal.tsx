import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/motion";

type ScriptLine = {
  text: string;
  className: string;
};

const LINES: ScriptLine[] = [
  { text: "$ whoami", className: "hero-term-cmd" },
  { text: "> joao-felipe — full-stack & mobile", className: "hero-term-out" },
  { text: "$ npm run build", className: "hero-term-cmd" },
  { text: "> ✓ 7 anos de produção", className: "hero-term-cmd" },
  { text: "$ vercel deploy", className: "hero-term-cmd" },
  { text: "> ✓ deploy ativo", className: "hero-term-cmd" },
  { text: "$ ls projetos", className: "hero-term-cmd" },
  {
    text: "> field-ops / arca-pipeline / torre-forte / js-aromas / webhook-box4pets",
    className: "hero-term-out",
  },
  { text: "$ git status", className: "hero-term-cmd" },
  { text: "> On branch main — working tree clean", className: "hero-term-out" },
  { text: '$ echo "disponível para novos projetos"', className: "hero-term-cmd" },
  { text: "> vamos construir algo juntos?", className: "hero-term-cmd" },
];

const CLEAR_CMD = "$ clear";
const CHAR_MS = 50;
const AFTER_LINE_MS = 480;
const END_PAUSE_MS = 3000;

type Phase = "typing" | "afterLine" | "endPause" | "typingClear" | "restart";

type DisplayLine = {
  text: string;
  className: string;
};

/**
 * Terminal em loop via máquina de estados (useEffect + timeouts).
 * Não depende de animação CSS one-shot.
 */
export function HeroTerminal({ className }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);
  const [phase, setPhase] = useState<Phase>("typing");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [draft, setDraft] = useState("");
  const [draftClass, setDraftClass] = useState(LINES[0].className);
  const [lines, setLines] = useState<DisplayLine[]>([]);

  useEffect(() => {
    setReduced(prefersReducedMotion());
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const sync = (inView: boolean) => {
      setPaused(!(inView && document.visibilityState === "visible"));
    };

    const io = new IntersectionObserver(
      ([entry]) => sync(entry.isIntersecting),
      { threshold: 0.12 },
    );
    io.observe(node);

    const onVisibility = () => {
      const rect = node.getBoundingClientRect();
      const inView = rect.bottom > 40 && rect.top < window.innerHeight - 40;
      sync(inView);
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (reduced || paused) return;

    let timeout: ReturnType<typeof setTimeout> | undefined;

    if (phase === "typing") {
      const current = LINES[lineIndex];
      if (!current) {
        setPhase("endPause");
        return;
      }

      if (charIndex === 0) {
        setDraftClass(current.className);
      }

      timeout = setTimeout(() => {
        const next = charIndex + 1;
        setDraft(current.text.slice(0, next));
        setCharIndex(next);

        if (next >= current.text.length) {
          setLines((prev) => [...prev, { text: current.text, className: current.className }]);
          setDraft("");
          setCharIndex(0);
          if (lineIndex >= LINES.length - 1) {
            setPhase("endPause");
          } else {
            setPhase("afterLine");
          }
        }
      }, CHAR_MS);
    }

    if (phase === "afterLine") {
      timeout = setTimeout(() => {
        setLineIndex((i) => i + 1);
        setCharIndex(0);
        setDraft("");
        setPhase("typing");
      }, AFTER_LINE_MS);
    }

    if (phase === "endPause") {
      timeout = setTimeout(() => {
        setDraft("");
        setCharIndex(0);
        setDraftClass("hero-term-cmd");
        setPhase("typingClear");
      }, END_PAUSE_MS);
    }

    if (phase === "typingClear") {
      timeout = setTimeout(() => {
        const next = charIndex + 1;
        setDraft(CLEAR_CMD.slice(0, next));
        setCharIndex(next);
        if (next >= CLEAR_CMD.length) {
          setPhase("restart");
        }
      }, CHAR_MS);
    }

    if (phase === "restart") {
      timeout = setTimeout(() => {
        setLines([]);
        setDraft("");
        setCharIndex(0);
        setLineIndex(0);
        setDraftClass(LINES[0].className);
        setPhase("typing");
      }, AFTER_LINE_MS);
    }

    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [reduced, paused, phase, lineIndex, charIndex]);

  return (
    <div ref={rootRef} className={cn("hero-terminal", className)}>
      <div className="hero-terminal-chrome" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <pre className="hero-terminal-body">
        <code>
          {(reduced ? LINES : lines).map((line, index) => (
            <div key={`${index}-${line.text}`} className={line.className}>
              {line.text}
            </div>
          ))}
          <div className={cn("hero-term-live", reduced ? undefined : draftClass)}>
            {!reduced && <span>{draft}</span>}
            <span className="hero-term-cursor animate-pulse" aria-hidden="true">
              _
            </span>
          </div>
        </code>
      </pre>
    </div>
  );
}
