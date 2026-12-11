"use client"

import { useEffect, useState } from "react"
import {
  AnimatePresence,
  m,
  MotionConfig,
  useReducedMotion,
  type MotionProps,
} from "motion/react"

import { cn } from "@/lib/utils"

interface WordRotateProps {
  words: string[]
  duration?: number
  motionProps?: MotionProps
  className?: string
}

export function WordRotate({
  words,
  duration = 2500,
  motionProps = {
    initial: { opacity: 0, y: -50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 50 },
    transition: { duration: 0.25, ease: "easeOut" },
  },
  className,
}: WordRotateProps) {
  const [index, setIndex] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || words.length <= 1) return

    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length)
    }, duration)

    return () => clearInterval(interval)
  }, [words, duration, reduceMotion])

  return (
    <div className={cn("overflow-hidden py-2", className)}>
      <MotionConfig reducedMotion="user">
        <AnimatePresence mode="wait">
          <m.span
            key={words[index]}
            className="inline-block w-full"
            {...(reduceMotion ? { initial: false } : motionProps)}
          >
            {words[index]}
          </m.span>
        </AnimatePresence>
      </MotionConfig>
    </div>
  )
}
