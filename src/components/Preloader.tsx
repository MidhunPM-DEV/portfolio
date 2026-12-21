"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SITE_CONFIG } from "@/data/portfolio";

const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const;

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const raf = window.requestAnimationFrame(() => {
        setProgress(100);
        setVisible(false);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    document.body.style.overflow = "hidden";

    const duration = 950;
    const start = performance.now();
    let rafId = 0;
    let closeTimeout = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease-out cubic so counter accelerates briskly and settles crisply at 100
      const eased = 1 - Math.pow(1 - t, 3);
      const nextValue = Math.round(eased * 100);
      setProgress(nextValue);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        closeTimeout = window.setTimeout(() => {
          document.body.style.overflow = "";
          setVisible(false);
        }, 160);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(closeTimeout);
      document.body.style.overflow = "";
    };
  }, []);

  const formattedProgress = String(progress).padStart(2, "0");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          aria-hidden="true"
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.78, ease: CURTAIN_EASE }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0A0A0A] px-5 py-6 text-[#F5F5F5] sm:px-8 md:px-10 lg:px-14"
        >
          {/* Top hairline brand metadata */}
          <div className="flex items-center justify-between text-[11px] tracking-[0.16em] text-[#888888] uppercase">
            <span>{SITE_CONFIG.brand}</span>
            <span className="hidden sm:inline-block">{SITE_CONFIG.locationShort}</span>
          </div>

          {/* Center counter + hairline draw bar */}
          <div className="mx-auto flex w-full max-w-[1680px] flex-col items-center">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(3.2rem,9vw,6.8rem)] leading-none font-extralight tracking-[-0.03em] text-[#F5F5F5] tabular-nums"
            >
              {formattedProgress}
            </motion.span>

            <div className="mt-6 h-px w-full max-w-[260px] overflow-hidden bg-[#252525] sm:max-w-[340px]">
              <div
                className="h-full bg-[#F5F5F5] transition-[width] duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Bottom status label */}
          <div className="flex items-center justify-between text-[10px] tracking-[0.18em] text-[#666666] uppercase">
            <span>{SITE_CONFIG.role}</span>
            <span>{SITE_CONFIG.copyrightYear}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
