"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { MARQUEE_ITEMS } from "@/data/portfolio";

function wrap(min: number, max: number, value: number) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

export function VelocityMarquee() {
  const baseX = useMotionValue(0);
  const directionRef = useRef<number>(1);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 55,
    stiffness: 380,
  });

  // Gentle velocity multiplier — whisper-subtle acceleration as you scroll
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 2.2], {
    clamp: false,
  });

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const baseSpeed = 1.6; // % per second — serene editorial tempo
    let moveBy = directionRef.current * baseSpeed * (delta / 1000);

    const velocity = velocityFactor.get();
    if (velocity < -0.05) {
      directionRef.current = -1;
    } else if (velocity > 0.05) {
      directionRef.current = 1;
    }

    moveBy += directionRef.current * Math.abs(velocity) * (delta / 1000) * 1.15;
    baseX.set(baseX.get() - moveBy);
  });

  const track = (
    <div className="flex shrink-0 items-center gap-10 pr-10 md:gap-14 md:pr-14">
      {MARQUEE_ITEMS.map((item, idx) => (
        <span
          key={`${item}-${idx}`}
          className="inline-flex items-center gap-10 text-[clamp(0.85rem,1.35vw,1.1rem)] font-light tracking-[0.28em] whitespace-nowrap text-[#777777] uppercase md:gap-14"
        >
          <span>{item}</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#3A3A3A]" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-label="Core technologies"
      className="relative w-full overflow-hidden border-y border-[#252525] bg-[#0A0A0A] py-5 md:py-6"
    >
      <motion.div style={{ x }} className="flex w-max will-change-transform">
        {track}
        {track}
      </motion.div>
    </div>
  );
}
