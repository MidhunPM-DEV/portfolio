"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, type ProjectItem } from "@/data/portfolio";
import { DeviceMockup } from "./DeviceMockup";
import {
  EDITORIAL_EASE,
  EditorialReveal,
  HairlineRule,
} from "./MotionPrimitives";

interface CaseStudyViewProps {
  project: ProjectItem;
  prev: ProjectItem;
  next: ProjectItem;
  total: number;
}

export function CaseStudyView({
  project,
  prev,
  next,
  total,
}: CaseStudyViewProps) {
  const formattedTotal = String(total).padStart(2, "0");

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      {/* Minimal persistent top bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/92 backdrop-blur-[2px]">
        <div className="mx-auto flex w-full max-w-[1680px] items-center justify-between px-5 py-5 sm:px-8 md:px-10 lg:px-14">
          <Link
            href="/#work"
            data-cursor="BACK"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.14em] text-muted uppercase transition-colors duration-300 hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>BACK TO WORK</span>
          </Link>

          <Link
            href="/"
            className="hidden text-[11px] font-medium tracking-[0.14em] text-foreground uppercase transition-opacity duration-300 hover:opacity-70 sm:inline-block"
          >
            {SITE_CONFIG.brand}
          </Link>

          <span className="text-[11px] tracking-[0.16em] text-muted tabular-nums uppercase">
            {project.index} / {formattedTotal}
          </span>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-[1680px] px-5 pt-16 pb-20 sm:px-8 md:pt-24 lg:px-14 lg:pt-28">
        {/* Hero Title & Status */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        >
          <div className="flex flex-wrap items-center gap-4 text-[11px] tracking-[0.16em] text-muted uppercase">
            <span>
              {project.index} — {project.category}
            </span>
            <span className="border border-border px-2.5 py-0.5 text-[10px] text-[#B8B8B8]">
              {project.status} TEMPLATE
            </span>
          </div>

          <h1 className="font-display mt-6 max-w-[18ch] text-[clamp(2.5rem,7.2vw,6.2rem)] leading-[0.94] font-light tracking-[-0.03em] text-foreground">
            {project.title}
          </h1>

          <p className="mt-8 max-w-[58ch] text-[clamp(1rem,1.5vw,1.25rem)] leading-[1.65] font-light text-[#A8A8A8]">
            {project.description}
          </p>
        </motion.div>

        {/* Hairline Metadata Grid */}
        <motion.dl
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: EDITORIAL_EASE }}
          className="mt-14 grid grid-cols-1 border-t border-border sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          <div className="border-b border-border py-6 sm:pr-6">
            <dt className="text-[10px] tracking-[0.18em] text-muted uppercase">
              ROLE
            </dt>
            <dd className="mt-2 text-[14px] font-normal text-foreground">
              {project.role}
            </dd>
          </div>
          <div className="border-b border-border py-6 sm:px-6">
            <dt className="text-[10px] tracking-[0.18em] text-muted uppercase">
              STATUS
            </dt>
            <dd className="mt-2 text-[14px] font-normal text-foreground">
              {project.year} / {project.status}
            </dd>
          </div>
          <div className="border-b border-border py-6 sm:pr-6 lg:px-6">
            <dt className="text-[10px] tracking-[0.18em] text-muted uppercase">
              DELIVERABLES
            </dt>
            <dd className="mt-2 text-[14px] font-normal text-foreground">
              {project.deliverables.join(", ")}
            </dd>
          </div>
          <div className="border-b border-border py-6 sm:pl-6">
            <dt className="text-[10px] tracking-[0.18em] text-muted uppercase">
              STACK
            </dt>
            <dd className="mt-2 text-[14px] font-normal text-foreground">
              {project.stack.join(" · ")}
            </dd>
          </div>
        </motion.dl>

        {/* Sculptural Device Mockup Stage */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: EDITORIAL_EASE }}
          className="mt-14 md:mt-20"
        >
          <DeviceMockup project={project} />
        </motion.div>

        {/* 01 — Overview */}
        <section className="mt-24 md:mt-32">
          <HairlineRule className="mb-12" />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-3">
              <p className="text-[11px] font-medium tracking-[0.18em] text-muted uppercase">
                01 — OVERVIEW
              </p>
            </EditorialReveal>
            <EditorialReveal delay={0.08} className="lg:col-span-9">
              <p className="font-display max-w-[34ch] text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.22] font-light tracking-[-0.015em] text-foreground">
                {project.overview}
              </p>
              <p className="mt-8 max-w-[60ch] text-[15px] leading-[1.78] font-light text-[#9E9E9E]">
                {project.details}
              </p>
            </EditorialReveal>
          </div>
        </section>

        {/* 02 — Architecture & Technical Notes */}
        <section className="mt-24 md:mt-32">
          <HairlineRule className="mb-12" />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-3">
              <p className="text-[11px] font-medium tracking-[0.18em] text-muted uppercase">
                02 — ARCHITECTURE NOTES
              </p>
            </EditorialReveal>
            <div className="border-t border-border lg:col-span-9">
              {project.architectureNotes.map((note, idx) => (
                <EditorialReveal
                  key={note.index}
                  delay={0.05 * idx}
                  className="grid grid-cols-1 gap-4 border-b border-border py-8 md:grid-cols-12 md:gap-8 md:py-10"
                >
                  <div className="flex items-baseline gap-4 md:col-span-5">
                    <span className="text-[11px] tracking-[0.14em] text-[#666666] tabular-nums">
                      {note.index}
                    </span>
                    <h2 className="font-display text-xl font-light text-foreground sm:text-2xl">
                      {note.heading}
                    </h2>
                  </div>
                  <p className="max-w-[52ch] pl-8 text-[14px] leading-[1.75] font-light text-[#969696] md:col-span-7 md:pl-0">
                    {note.body}
                  </p>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 03 — Editable Checklist & CTA */}
        <section className="mt-24 md:mt-32">
          <HairlineRule className="mb-12" />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-3">
              <p className="text-[11px] font-medium tracking-[0.18em] text-muted uppercase">
                03 — REPLACE WHEN READY
              </p>
            </EditorialReveal>
            <EditorialReveal delay={0.06} className="lg:col-span-9">
              <ul className="flex flex-col gap-4 border-b border-border pb-10">
                {project.checklist.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-baseline gap-4 text-[14px] leading-[1.65] font-light text-[#A8A8A8]"
                  >
                    <span className="text-[10px] tracking-[0.14em] text-[#666666] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-[11px] tracking-[0.1em] text-subtle">
                  Edit in <code className="text-[#A8A8A8]">src/data/portfolio.ts</code>
                </span>
                <Link
                  href="/#contact"
                  data-cursor="OPEN"
                  className="group inline-flex items-center gap-2 border border-foreground bg-foreground px-5 py-3 text-[11px] font-medium tracking-[0.14em] text-background uppercase transition-colors duration-300 hover:bg-transparent hover:text-foreground"
                >
                  <span>START A CONVERSATION</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </EditorialReveal>
          </div>
        </section>

        {/* Prev / Next Case Study Navigation */}
        <nav
          aria-label="Adjacent case studies"
          className="mt-28 grid grid-cols-1 border-t border-border sm:grid-cols-2 lg:mt-36"
        >
          <Link
            href={`/work/${prev.id}`}
            data-cursor="PREV"
            className="group flex flex-col justify-between gap-4 border-b border-border py-10 sm:border-r sm:pr-8 md:py-14"
          >
            <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.18em] text-muted uppercase">
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1"
                strokeWidth={1.5}
              />
              <span>PREVIOUS / {prev.index}</span>
            </span>
            <span className="font-display text-[clamp(1.4rem,2.6vw,2.25rem)] font-light tracking-[-0.02em] text-foreground transition-opacity duration-300 group-hover:opacity-75">
              {prev.title}
            </span>
          </Link>

          <Link
            href={`/work/${next.id}`}
            data-cursor="NEXT"
            className="group flex flex-col justify-between gap-4 border-b border-border py-10 sm:items-end sm:pl-8 sm:text-right md:py-14"
          >
            <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.18em] text-muted uppercase">
              <span>NEXT / {next.index}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </span>
            <span className="font-display text-[clamp(1.4rem,2.6vw,2.25rem)] font-light tracking-[-0.02em] text-foreground transition-opacity duration-300 group-hover:opacity-75">
              {next.title}
            </span>
          </Link>
        </nav>

        {/* Minimal Footer */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-[11px] tracking-[0.14em] text-muted uppercase">
          <span>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brand}
          </span>
          <Link
            href="/#work"
            className="editorial-link transition-colors hover:text-foreground"
          >
            ALL PROJECTS
          </Link>
        </div>
      </main>
    </div>
  );
}
