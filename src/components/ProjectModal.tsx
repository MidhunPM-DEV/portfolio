"use client";

import Image from "next/image";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./MotionPrimitives";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 p-0 backdrop-blur-[2px] sm:p-6"
        >
          <motion.div
            initial={{ x: "100%", opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.6 }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative flex h-full w-full max-w-[780px] flex-col overflow-y-auto border-l border-border bg-background sm:h-[calc(100svh-3rem)] sm:border"
          >
            {/* Sticky modal top bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/95 px-6 py-5 backdrop-blur-[2px] sm:px-8">
              <div className="flex items-center gap-4 text-[11px] tracking-[0.14em] text-muted uppercase">
                <span>{project.index}</span>
                <span aria-hidden="true">/</span>
                <span>{project.category}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                data-cursor="CLOSE"
                aria-label="Close project preview"
                className="inline-flex h-9 w-9 items-center justify-center border border-border text-foreground transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Large monochrome preview */}
            <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-border bg-[#111111]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 780px"
                className="editorial-monochrome object-cover"
              />
            </div>

            {/* Content body */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-10">
              <div>
                <div className="inline-flex items-center border border-border px-3 py-1 text-[10px] tracking-[0.16em] text-muted uppercase">
                  {project.status} — Ready for your project details
                </div>

                <h3
                  id="project-modal-title"
                  className="font-display mt-6 text-[clamp(2rem,4vw,3rem)] leading-[1.02] font-light tracking-[-0.02em] text-foreground"
                >
                  {project.title}
                </h3>

                <p className="mt-6 max-w-[58ch] text-[15px] leading-[1.78] font-light text-[#B0B0B0]">
                  {project.details}
                </p>

                <div className="mt-10 border-t border-border pt-6">
                  <p className="text-[10px] tracking-[0.18em] text-muted uppercase">
                    TECHNOLOGY STACK
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="text-[14px] font-normal text-foreground"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                <span className="text-[11px] tracking-[0.1em] text-subtle">
                  Editable in <code className="text-[#9A9A9A]">src/data/portfolio.ts</code>
                </span>

                <a
                  href={project.projectUrl}
                  onClick={onClose}
                  className="group inline-flex items-center gap-2 border border-foreground bg-foreground px-5 py-3 text-[11px] font-medium tracking-[0.14em] text-background uppercase transition-colors duration-300 hover:bg-transparent hover:text-foreground"
                >
                  <span>DISCUSS A SIMILAR BUILD</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
