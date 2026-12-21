"use client";

import { useRef, type ReactNode } from "react";
import { motion, MotionConfig, useScroll, useTransform } from "motion/react";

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

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
}

export function ParallaxFrame({
  children,
  className = "",
}: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Percentage drift guarantees full bleed on every screen size with zero edge gaps
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <div ref={containerRef} className={`relative h-full w-full overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute -top-[7%] right-0 left-0 h-[114%]">
        {children}
      </motion.div>
    </div>
  );
}
