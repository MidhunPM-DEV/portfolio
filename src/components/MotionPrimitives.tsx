"use client";

import { motion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
    >
      {children}
    </MotionConfig>
  );
}

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function EditorialReveal({
  children,
  className,
  delay = 0,
  y = 24,
}: EditorialRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.8, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HairlineRuleProps {
  className?: string;
  delay?: number;
}

export function HairlineRule({ className = "", delay = 0 }: HairlineRuleProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.9, delay, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: "left" }}
      className={`h-px w-full bg-[#252525] ${className}`}
    />
  );
}
