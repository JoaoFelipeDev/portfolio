import { LazyMotion, domAnimation } from "motion/react";
import type { ReactNode } from "react";

/**
 * Carrega features de animação sob demanda (domAnimation).
 * Sem `strict` para que componentes que usam `motion.*` (Magic UI etc.) continuem válidos.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
