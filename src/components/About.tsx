"use client";

import { ABOUT_CONTENT } from "@/data/portfolio";
import { EditorialReveal, HairlineRule } from "./MotionPrimitives";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative w-full bg-[#0A0A0A] px-5 py-24 sm:px-8 md:py-32 lg:px-14 lg:py-40"
    >
      <div className="mx-auto w-full max-w-[1680px]">
        <HairlineRule className="mb-12 md:mb-16" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Section index / label column */}
          <EditorialReveal className="lg:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#888888] uppercase">
              {ABOUT_CONTENT.index} — {ABOUT_CONTENT.eyebrow}
            </p>
          </EditorialReveal>

          {/* Main editorial content column */}
          <div className="lg:col-span-9">
            <EditorialReveal delay={0.08}>
              <h2
                id="about-heading"
                className="font-display max-w-[920px] text-[clamp(2rem,4.4vw,3.85rem)] leading-[1.08] font-light tracking-[-0.02em] text-[#F5F5F5]"
              >
                {ABOUT_CONTENT.lead}
              </h2>
            </EditorialReveal>

            <div className="mt-12 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-2 md:gap-14">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <EditorialReveal key={idx} delay={0.14 + idx * 0.08}>
                  <p className="max-w-[46ch] text-[15px] leading-[1.78] font-light text-[#A3A3A3]">
                    {paragraph}
                  </p>
                </EditorialReveal>
              ))}
            </div>

            {/* Minimal hairline specification list */}
            <dl className="mt-16 grid grid-cols-1 border-t border-[#252525] sm:grid-cols-2 lg:mt-20">
              {ABOUT_CONTENT.details.map((item, idx) => (
                <EditorialReveal
                  key={item.label}
                  delay={0.12 + idx * 0.05}
                  className={`flex flex-col gap-2 border-b border-[#252525] py-6 ${
                    idx % 2 === 1 ? "sm:pl-8" : "sm:pr-8"
                  }`}
                >
                  <dt className="text-[10px] tracking-[0.18em] text-[#888888] uppercase">
                    {item.label}
                  </dt>
                  <dd className="text-[15px] font-normal tracking-[-0.01em] text-[#F5F5F5]">
                    {item.value}
                  </dd>
                </EditorialReveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
