import type { Transition, Variants } from "motion/react";

/** Spring padrão — resposta firme para UI interativa. */
export const springDefault: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
};

/** Spring suave — entradas e reveals de seção. */
export const springSoft: Transition = {
  type: "spring",
  stiffness: 200,
  damping: 25,
};

/** Variantes de reveal (opacity + translateY). */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

/**
 * Retorna true quando o usuário pediu menos movimento.
 * Seguro em SSR (retorna false no servidor).
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Ajusta transição/animação para no-op quando prefers-reduced-motion está ativo.
 */
export function withReducedMotion<T extends Transition>(transition: T): T | { duration: number } {
  if (prefersReducedMotion()) {
    return { duration: 0 };
  }
  return transition;
}

/** Variantes de reveal que respeitam prefers-reduced-motion. */
export function getRevealVariants(): Variants {
  if (prefersReducedMotion()) {
    return {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0 },
    };
  }
  return revealVariants;
}
