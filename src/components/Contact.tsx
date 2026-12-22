"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/portfolio";
import { EditorialReveal, HairlineRule } from "./MotionPrimitives";
import { smoothScrollToTop } from "./SmoothScroll";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  const handleBackToTop = () => {
    smoothScrollToTop();
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full bg-background px-5 pt-24 pb-10 sm:px-8 md:pt-32 lg:px-14 lg:pt-40 lg:pb-12"
    >
      <div className="mx-auto w-full max-w-[1680px]">
        <HairlineRule className="mb-12 md:mb-16" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <EditorialReveal className="lg:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.18em] text-muted uppercase">
              04 — CONTACT
            </p>
            <p className="mt-4 max-w-[26ch] text-[13px] leading-[1.65] font-light text-subtle">
              {SITE_CONFIG.availability}
            </p>
          </EditorialReveal>

          <div className="lg:col-span-9">
            <EditorialReveal delay={0.06}>
              <h2
                id="contact-heading"
                className="font-display text-[clamp(2.5rem,7.2vw,6.4rem)] leading-[0.94] font-light tracking-[-0.03em] text-foreground uppercase"
              >
                <span className="block">HAVE AN IDEA?</span>
                <span className="block">LET&apos;S BUILD IT.</span>
              </h2>
            </EditorialReveal>

            {/* Primary Email Row */}
            <EditorialReveal delay={0.14} className="mt-14 border-t border-border pt-8 md:mt-20">
              <p className="text-[10px] tracking-[0.18em] text-muted uppercase">
                EMAIL
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  data-cursor="COPY"
                  className="font-display editorial-link text-[clamp(1.4rem,3vw,2.4rem)] font-light tracking-[-0.015em] text-foreground break-all sm:break-normal"
                >
                  {SITE_CONFIG.emailDisplay}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor={copied ? "DONE" : "COPY"}
                  aria-label="Copy email address"
                  className="inline-flex cursor-pointer items-center gap-2 border border-border px-4 py-2.5 text-[10px] tracking-[0.16em] text-[#D4D4D4] uppercase transition-colors duration-300 hover:border-foreground hover:text-foreground"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>
              </div>
            </EditorialReveal>

            {/* Social Directory */}
            <EditorialReveal delay={0.2} className="mt-12 border-t border-border">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="group flex items-center justify-between border-b border-border py-6 transition-colors duration-300 hover:border-foreground/40"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-8">
                    <span className="w-28 text-[11px] font-medium tracking-[0.16em] text-foreground uppercase">
                      {social.label}
                    </span>
                    <span className="text-[14px] font-light text-muted transition-colors duration-300 group-hover:text-[#D4D4D4]">
                      {social.handle}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                    strokeWidth={1.5}
                  />
                </a>
              ))}
            </EditorialReveal>
          </div>
        </div>

        {/* Minimal Footer */}
        <div className="mt-24 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 sm:flex-row sm:items-center lg:mt-32">
          <div className="flex flex-col gap-1 text-[11px] tracking-[0.14em] text-muted uppercase sm:flex-row sm:items-center sm:gap-6">
            <span>
              &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brand}
            </span>
            <span className="hidden text-[#444444] sm:inline" aria-hidden="true">
              /
            </span>
            <span>{SITE_CONFIG.locationShort}</span>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="group inline-flex cursor-pointer items-center gap-2 text-[11px] tracking-[0.16em] text-muted uppercase transition-colors duration-300 hover:text-foreground"
          >
            <span>BACK TO TOP</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
