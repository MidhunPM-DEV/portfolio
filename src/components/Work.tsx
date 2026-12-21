"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { EditorialReveal, HairlineRule, ParallaxFrame } from "./MotionPrimitives";
import { ProjectModal } from "./ProjectModal";

export function Work() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative w-full bg-[#0A0A0A] px-5 py-24 sm:px-8 md:py-32 lg:px-14 lg:py-40"
    >
      <div className="mx-auto w-full max-w-[1680px]">
        <HairlineRule className="mb-12 md:mb-16" />

        {/* Section header row */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <EditorialReveal className="lg:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#888888] uppercase">
              03 — SELECTED WORK
            </p>
          </EditorialReveal>

          <div className="flex flex-col justify-between gap-6 lg:col-span-9 lg:flex-row lg:items-end">
            <EditorialReveal delay={0.06}>
              <h2
                id="work-heading"
                className="font-display text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.98] font-light tracking-[-0.025em] text-[#F5F5F5] uppercase"
              >
                PROJECT ARCHIVE.
              </h2>
            </EditorialReveal>

            <EditorialReveal delay={0.12}>
              <p className="max-w-[38ch] text-[13px] leading-[1.65] font-light text-[#888888]">
                Placeholder templates reserved for completed builds and
                screenshots — easily updated from a single data file.
              </p>
            </EditorialReveal>
          </div>
        </div>

        {/* Editorial asymmetric project entries */}
        <div className="mt-20 flex flex-col gap-24 md:mt-28 md:gap-32 lg:gap-40">
          {PROJECTS.map((project, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <EditorialReveal
                key={project.id}
                delay={0.06}
                className="group border-t border-[#252525] pt-8 md:pt-10"
              >
                <article
                  className={`grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12 ${
                    isReversed ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* Large monochrome visual */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect ${project.title} preview`}
                    className={`relative block w-full cursor-pointer overflow-hidden bg-[#111111] text-left focus-visible:outline-offset-4 ${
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
                    <span className="absolute top-4 left-4 border border-[#F5F5F5]/25 bg-[#0A0A0A]/80 px-2.5 py-1 text-[10px] tracking-[0.16em] text-[#D4D4D4] uppercase">
                      {project.status}
                    </span>
                  </button>

                  {/* Minimal editorial metadata column */}
                  <div
                    className={`flex flex-col justify-between gap-8 ${
                      project.aspect === "wide"
                        ? "lg:col-span-4"
                        : "lg:col-span-5"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] tracking-[0.15em] text-[#888888] uppercase">
                        <span>
                          {project.index} — {project.category}
                        </span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="font-display mt-5 text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.06] font-light tracking-[-0.02em] text-[#F5F5F5]">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="cursor-pointer text-left transition-opacity duration-300 hover:opacity-75"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-5 max-w-[44ch] text-[14px] leading-[1.72] font-light text-[#969696]">
                        {project.description}
                      </p>

                      {/* Minimal inline stack metadata */}
                      <p className="mt-6 text-[11px] leading-[1.8] tracking-[0.1em] text-[#7A7A7A] uppercase">
                        {project.stack.join("  ·  ")}
                      </p>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="editorial-link cursor-pointer gap-2 text-[11px] font-medium tracking-[0.16em] text-[#F5F5F5] uppercase"
                      >
                        <span>VIEW PROJECT</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.5}
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </EditorialReveal>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
