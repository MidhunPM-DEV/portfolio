"use client";

import { EXPERTISE_GROUPS } from "@/data/portfolio";
import { EditorialReveal, HairlineRule } from "./MotionPrimitives";

export function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative w-full bg-[#0A0A0A] px-5 py-24 sm:px-8 md:py-32 lg:px-14 lg:py-40"
    >
      <div className="mx-auto w-full max-w-[1680px]">
        <HairlineRule className="mb-12 md:mb-16" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Eyebrow */}
          <EditorialReveal className="lg:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#888888] uppercase">
              02 — EXPERTISE
            </p>
          </EditorialReveal>

          {/* Header */}
          <div className="lg:col-span-9">
            <EditorialReveal delay={0.06} className="mb-14 md:mb-20">
              <h2
                id="expertise-heading"
                className="font-display text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.98] font-light tracking-[-0.025em] text-[#F5F5F5] uppercase"
              >
                CAPABILITIES &amp; STACK.
              </h2>
              <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.7] font-light text-[#888888]">
                A focused technical toolkit shaped around cross-platform mobile
                engineering, modern web architecture, and thoughtful
                AI-assisted workflows.
              </p>
            </EditorialReveal>

            {/* Pure typographic skill rows — zero percentage bars */}
            <div className="border-t border-[#252525]">
              {EXPERTISE_GROUPS.map((group, idx) => (
                <EditorialReveal
                  key={group.index}
                  delay={0.08 + idx * 0.06}
                  className="group grid grid-cols-1 gap-6 border-b border-[#252525] py-10 transition-colors duration-500 md:grid-cols-12 md:gap-8 md:py-14"
                >
                  <div className="md:col-span-5">
                    <div className="flex items-baseline gap-4">
                      <span className="text-[11px] tracking-[0.14em] text-[#666666]">
                        {group.index}
                      </span>
                      <h3 className="font-display text-xl font-light tracking-[0.04em] text-[#F5F5F5] uppercase transition-transform duration-500 group-hover:translate-x-1 sm:text-2xl">
                        {group.category}
                      </h3>
                    </div>
                    <p className="mt-4 max-w-[38ch] pl-8 text-[14px] leading-[1.68] font-light text-[#888888]">
                      {group.summary}
                    </p>
                  </div>

                  <div className="pl-8 md:col-span-7 md:pl-0">
                    <ul className="flex flex-wrap gap-x-8 gap-y-4">
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="font-display text-[clamp(1.2rem,2.1vw,1.65rem)] font-light tracking-[-0.01em] text-[#D8D8D8] transition-colors duration-300 hover:text-[#FFFFFF]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
