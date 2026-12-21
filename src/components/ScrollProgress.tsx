"use client";

import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 36,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-px bg-[#252525]/45"
    >
      <motion.div
        style={{ scaleX, transformOrigin: "left" }}
        className="h-full w-full bg-[#F5F5F5]"
      />
    </div>
  );
}
