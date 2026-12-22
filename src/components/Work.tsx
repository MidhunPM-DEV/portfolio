"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import {
  EDITORIAL_EASE,
  EditorialReveal,
  HairlineRule,
  ParallaxFrame,
} from "./MotionPrimitives";

type ViewMode = "editorial" | "index";

export function Work() {
  const [viewMode, setViewMode] = useState<ViewMode>("editorial");
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [canHoverPreview, setCanHoverPreview] = useState(false);

  // Smooth spring-tracked floating image for Index mode (desktop fine-pointer)
  const rawX = useMotionValue(-300);
  const rawY = useMotionValue(-300);
  const previewX = useSpring(rawX, { stiffness: 300, damping: 32, mass: 0.55 });
  const previewY = useSpring(rawY, { stiffness: 300, damping: 32, mass: 0.55 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const sync = () => setCanHoverPreview(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const handleIndexPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canHoverPreview) return;
    rawX.set(event.clientX + 26);
    rawY.set(event.clientY - 108);
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative w-full bg-background px-5 py-24 sm:px-8 md:py-32 lg:px-14 lg:py-40"
    >
      <div className="mx-auto w-full max-w-[1680px]">
        <HairlineRule className="mb-12 md:mb-16" />

        {/* Section header row */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <EditorialReveal className="lg:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.18em] text-muted uppercase">
              03 — SELECTED WORK
            </p>
          </EditorialReveal>

          <div className="flex flex-col justify-between gap-8 lg:col-span-9 lg:flex-row lg:items-end">
            <EditorialReveal delay={0.06}>
              <h2
                id="work-heading"
                className="font-display text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.98] font-light tracking-[-0.025em] text-foreground uppercase"
              >
                PROJECT ARCHIVE.
              </h2>
            </EditorialReveal>

            {/* Minimal Editorial / Index segmented view toggle */}
            <EditorialReveal delay={0.12} className="flex flex-col items-start gap-4 lg:items-end">
              <div
                role="tablist"
                aria-label="Project archive layout"
                className="inline-flex items-center border border-border"
              >
                {(
                  [
                    { id: "editorial", label: "EDITORIAL" },
                    { id: "index", label: "INDEX" },
                  ] as const
                ).map((option) => {
                  const isActive = viewMode === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setViewMode(option.id);
                        setHoveredProject(null);
                      }}
                      className={`relative cursor-pointer px-4 py-2 text-[10px] tracking-[0.18em] uppercase transition-colors duration-300 ${
                        isActive
                          ? "text-background"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="workViewToggleBg"
                          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                          className="absolute inset-0 bg-foreground"
                        />
                      )}
                      <span className="relative z-10">{option.label}</span>
                    </button>
                  );
                })}
              </div>

              <p className="max-w-[38ch] text-[12px] leading-[1.6] font-light text-muted lg:text-right">
                Placeholder templates ready for real builds and screenshots.
              </p>
            </EditorialReveal>
          </div>
        </div>

        {/* View container with crisp AnimatePresence swap */}
        <AnimatePresence mode="wait">
          {viewMode === "editorial" ? (
            <motion.div
              key="editorial-view"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="mt-20 flex flex-col gap-24 md:mt-28 md:gap-32 lg:gap-40"
            >
              {PROJECTS.map((project, idx) => {
                const isReversed = idx % 2 === 1;
                const href = `/work/${project.id}`;

                return (
                  <EditorialReveal
                    key={project.id}
                    delay={0.06}
                    className="group border-t border-border pt-8 md:pt-10"
                  >
                    <article
                      className={`grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12 ${
                        isReversed ? "lg:[&>*:first-child]:order-2" : ""
                      }`}
                    >
                      {/* Large monochrome visual linking to /work/[slug] */}
                      <Link
                        href={href}
                        data-cursor="VIEW"
                        aria-label={`Open ${project.title} case study`}
                        className={`relative block w-full overflow-hidden bg-[#111111] focus-visible:outline-offset-4 ${
                          project.aspect === "wide"
                            ? "aspect-[16/9] lg:col-span-8"
                            : "aspect-[16/10] lg:col-span-7"
                        }`}
                      >
                        <ParallaxFrame>
                          <Image
                            src={project.image}
                            alt={project.imageAlt}
                            fill
                            sizes={
                              project.aspect === "wide"
                                ? "(max-width: 1024px) 100vw, 66vw"
                                : "(max-width: 1024px) 100vw, 58vw"
                            }
                            className="editorial-monochrome object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                          />
                        </ParallaxFrame>
                        <span className="absolute top-4 left-4 border border-foreground/25 bg-background/80 px-2.5 py-1 text-[10px] tracking-[0.16em] text-[#D4D4D4] uppercase">
                          {project.status}
                        </span>
                      </Link>

                      {/* Minimal editorial metadata column */}
                      <div
                        className={`flex flex-col justify-between gap-8 ${
                          project.aspect === "wide"
                            ? "lg:col-span-4"
                            : "lg:col-span-5"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between text-[11px] tracking-[0.15em] text-muted uppercase">
                            <span>
                              {project.index} — {project.category}
                            </span>
                            <span>{project.year}</span>
                          </div>

                          <h3 className="font-display mt-5 text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.06] font-light tracking-[-0.02em] text-foreground">
                            <Link
                              href={href}
                              data-cursor="VIEW"
                              className="transition-opacity duration-300 hover:opacity-75"
                            >
                              {project.title}
                            </Link>
                          </h3>

                          <p className="mt-5 max-w-[44ch] text-[14px] leading-[1.72] font-light text-[#969696]">
                            {project.description}
                          </p>

                          <p className="mt-6 text-[11px] leading-[1.8] tracking-[0.1em] text-[#7A7A7A] uppercase">
                            {project.stack.join("  ·  ")}
                          </p>
                        </div>

                        <div className="pt-2">
                          <Link
                            href={href}
                            data-cursor="VIEW"
                            className="editorial-link gap-2 text-[11px] font-medium tracking-[0.16em] text-foreground uppercase"
                          >
                            <span>VIEW CASE STUDY</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              strokeWidth={1.5}
                            />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </EditorialReveal>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="index-view"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              onPointerMove={handleIndexPointerMove}
              onPointerLeave={() => setHoveredProject(null)}
              className="mt-16 md:mt-24"
            >
              {/* Swiss Table Column Headers */}
              <div className="hidden grid-cols-12 items-center border-b border-border pb-4 text-[10px] tracking-[0.18em] text-[#666666] uppercase md:grid">
                <span className="col-span-1">NO.</span>
                <span className="col-span-4">PROJECT</span>
                <span className="col-span-3">CATEGORY</span>
                <span className="col-span-3">STACK</span>
                <span className="col-span-1 text-right">OPEN</span>
              </div>

              <div>
                {PROJECTS.map((project) => {
                  const isDimmed =
                    hoveredProject !== null && hoveredProject.id !== project.id;

                  return (
                    <Link
                      key={project.id}
                      href={`/work/${project.id}`}
                      data-cursor="VIEW"
                      onPointerEnter={() => setHoveredProject(project)}
                      onFocus={() => setHoveredProject(project)}
                      onBlur={() => setHoveredProject(null)}
                      className={`group grid grid-cols-1 gap-3 border-b border-border py-7 transition-all duration-300 md:grid-cols-12 md:items-center md:gap-4 md:py-9 ${
                        isDimmed ? "opacity-35" : "opacity-100"
                      }`}
                    >
                      <span className="text-[11px] tracking-[0.14em] text-muted tabular-nums md:col-span-1">
                        {project.index}
                      </span>

                      <div className="flex items-center gap-3 md:col-span-4">
                        <span className="font-display text-[clamp(1.45rem,2.4vw,2.1rem)] leading-none font-light tracking-[-0.02em] text-foreground transition-transform duration-300 group-hover:translate-x-2">
                          {project.title}
                        </span>
                        <span className="border border-border px-2 py-0.5 text-[9px] tracking-[0.14em] text-muted uppercase">
                          {project.status}
                        </span>
                      </div>

                      <span className="text-[11px] tracking-[0.14em] text-muted uppercase md:col-span-3">
                        {project.category}
                      </span>

                      <span className="text-[12px] font-light text-[#888888] md:col-span-3">
                        {project.stack.slice(0, 3).join(", ")}
                      </span>

                      <span className="hidden justify-end md:col-span-1 md:flex">
                        <ArrowUpRight
                          className="h-4 w-4 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                          strokeWidth={1.5}
                        />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating cursor-following monochrome preview (Index mode, desktop only) */}
      <AnimatePresence>
        {viewMode === "index" && canHoverPreview && hoveredProject && (
          <motion.div
            key="floating-preview"
            aria-hidden="true"
            style={{ x: previewX, y: previewY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="pointer-events-none fixed top-0 left-0 z-40 hidden w-[320px] overflow-hidden border border-border bg-[#0E0E0E] shadow-[0_24px_60px_rgba(0,0,0,0.85)] md:block"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={hoveredProject.image}
                alt=""
                fill
                sizes="320px"
                className="editorial-monochrome object-cover"
              />
            </div>
            <div className="flex items-center justify-between border-t border-border px-3 py-2 text-[10px] tracking-[0.14em] text-muted uppercase">
              <span>{hoveredProject.category}</span>
              <span>{hoveredProject.index}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
