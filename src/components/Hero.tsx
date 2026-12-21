"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { KeralaClock } from "./KeralaClock";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle editorial depth on scroll — GPU-composited transform only
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-x-clip bg-[#0A0A0A] px-5 pt-22 pb-8 sm:px-8 md:pt-24 lg:px-14 lg:pt-24 lg:pb-10"
    >
      {/* Mobile-only compact location + live IST clock line beneath top header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.25, ease: EDITORIAL_EASE }}
        className="mb-5 flex justify-center sm:hidden"
      >
        <KeralaClock className="text-[10px] tracking-[0.16em] text-[#888888] uppercase" />
      </motion.div>

      {/* Main focal stack: central B&W portrait + overlapping display headline + supporting copy */}
      <div className="relative my-auto flex w-full max-w-[1440px] flex-col items-center justify-center">
        {/* Central sharp-edged monochrome portrait frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.985, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.1, ease: EDITORIAL_EASE }}
          style={{ y: portraitY }}
          className="relative aspect-[3/4] w-[min(78vw,310px)] overflow-hidden bg-[#ECECEC] sm:w-[330px] md:w-[clamp(300px,44vh,420px)]"
        >
          <motion.div style={{ scale: portraitScale }} className="relative h-full w-full">
            <Image
              src={SITE_CONFIG.portraitSrc}
              alt={SITE_CONFIG.portraitAlt}
              fill
              priority
              sizes="(max-width: 640px) 78vw, (max-width: 1024px) 360px, 420px"
              className="editorial-monochrome object-cover object-top"
            />
          </motion.div>

          {/* Whisper-subtle bottom scrim ensures crisp headline legibility with any user photo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/25 to-transparent"
          />
        </motion.div>

        {/* Oversized name title + refined subtitle lockup overlapping bottom portrait edge */}
        <motion.div
          style={{ y: headlineY }}
          className="relative z-10 -mt-[clamp(2.4rem,min(9.8vh,14vw),6.2rem)] flex w-full flex-col items-center text-center"
        >
          <div className="flex flex-col items-center uppercase select-none">
            <h1 className="block overflow-hidden pb-[0.04em]">
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.28, ease: EDITORIAL_EASE }}
                className="font-display block text-[clamp(2.75rem,min(11.4vw,13.5vh),8.5rem)] leading-[0.9] font-light tracking-[-0.025em] whitespace-nowrap text-[#F5F5F5]"
              >
                {SITE_CONFIG.heroHeadlineLine1}
              </motion.span>
            </h1>
            <p className="mt-2.5 block overflow-hidden sm:mt-3.5">
              <motion.span
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.42, ease: EDITORIAL_EASE }}
                className="font-display block text-[clamp(0.8rem,min(2.6vw,3.4vh),2.1rem)] leading-[1.15] font-light tracking-[0.26em] whitespace-nowrap text-[#E2E2E2]"
              >
                {SITE_CONFIG.heroHeadlineLine2}
              </motion.span>
            </p>
          </div>

          {/* Supporting uppercase introduction line matching the reference rhythm */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.58, ease: EDITORIAL_EASE }}
            className="mt-5 max-w-[540px] px-2 text-[11px] leading-[1.7] font-normal tracking-[0.11em] text-[#C8C8C8] uppercase sm:mt-6 sm:text-[12px]"
          >
            {SITE_CONFIG.heroIntro}
          </motion.p>
        </motion.div>
      </div>

      {/* Subtle scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.85, ease: EDITORIAL_EASE }}
        className="mt-8 flex w-full max-w-[1680px] items-center justify-center sm:justify-between"
      >
        <span className="hidden text-[10px] tracking-[0.16em] text-[#666666] uppercase sm:inline-block">
          {SITE_CONFIG.role}
        </span>

        <a
          href="#about"
          aria-label="Scroll to About section"
          className="group inline-flex items-center gap-2.5 text-[10px] tracking-[0.18em] text-[#888888] uppercase transition-colors duration-300 hover:text-[#F5F5F5]"
        >
          <span>SCROLL</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="inline-flex"
          >
            <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
          </motion.span>
        </a>

        <span className="hidden text-[10px] tracking-[0.16em] text-[#666666] uppercase sm:inline-block">
          {SITE_CONFIG.copyrightYear}
        </span>
      </motion.div>
    </section>
  );
}
