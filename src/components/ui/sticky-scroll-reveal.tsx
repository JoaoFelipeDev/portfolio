"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";

import { cn } from "@/lib/utils";

export type StickyScrollItem = {
  title: string;
  description: string;
  content?: React.ReactNode;
};

export const StickyScroll = ({
  content,
  contentClassName,
  className,
}: {
  content: StickyScrollItem[];
  contentClassName?: string;
  className?: string;
}) => {
  const [activeCard, setActiveCard] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  const cardLength = content.length;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const cardsBreakpoints = content.map((_, index) => index / Math.max(cardLength - 1, 1));
    const closestBreakpointIndex = cardsBreakpoints.reduce((acc, breakpoint, index) => {
      const distance = Math.abs(latest - breakpoint);
      if (distance < Math.abs(latest - cardsBreakpoints[acc])) {
        return index;
      }
      return acc;
    }, 0);
    setActiveCard(closestBreakpointIndex);
  });

  const cardTones = [
    "linear-gradient(145deg, #1a1510 0%, #2a2118 55%, #3a2a18 100%)",
    "linear-gradient(145deg, #141414 0%, #1f1a14 55%, #2a2118 100%)",
    "linear-gradient(145deg, #16120e 0%, #241c14 55%, #D99B5622 100%)",
    "linear-gradient(145deg, #121212 0%, #1a1510 60%, #2a2118 100%)",
  ];

  const [backgroundGradient, setBackgroundGradient] = useState(cardTones[0]);

  useEffect(() => {
    setBackgroundGradient(cardTones[activeCard % cardTones.length]);
  }, [activeCard]);

  return (
    <div ref={ref} className={cn("experience-sticky relative flex w-full gap-10 lg:gap-14", className)}>
      <div className="relative flex flex-1 items-start">
        <div className="w-full max-w-xl">
          {content.map((item, index) => (
            <motion.div
              key={`${item.title}-${index}`}
              className="experience-sticky-item"
              initial={reduceMotion ? false : { opacity: 0.35, y: 18 }}
              whileInView={
                reduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: activeCard === index ? 1 : 0.35, y: 0 }
              }
              animate={{
                opacity: activeCard === index ? 1 : 0.35,
              }}
              viewport={{ once: false, amount: 0.55 }}
              transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
            >
              <h3 className="font-display text-2xl font-semibold text-foreground md:text-3xl">
                {item.title}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="experience-sticky-panel">
        <motion.div
          layout={!reduceMotion}
          style={{ background: backgroundGradient }}
          className={cn(
            "experience-sticky-card relative overflow-hidden",
            contentClassName,
          )}
          transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
        >
          <motion.div
            key={activeCard}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeOut" }}
            className="relative z-10 flex h-full flex-col justify-between p-6 md:p-7"
          >
            {content[activeCard]?.content ?? null}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
