"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export function Header() {
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-500 ${
          scrolled
            ? "border-b border-[#252525] bg-[#0A0A0A]/92 backdrop-blur-[2px]"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1680px] items-center justify-between px-5 py-5 sm:px-8 md:px-10 lg:px-14 lg:py-6">
          {/* Left: Personal brand + offset location (faithful to reference) */}
          <div className="flex items-center gap-8 md:gap-14 lg:gap-24">
            <a
              href="#home"
              onClick={() => handleNavClick("home")}
              className="text-[11px] font-medium tracking-[0.14em] text-[#F5F5F5] uppercase transition-opacity duration-300 hover:opacity-70"
            >
              {SITE_CONFIG.brand}
            </a>

            <span className="hidden text-[11px] font-normal tracking-[0.14em] text-[#B8B8B8] uppercase sm:inline-block">
              {SITE_CONFIG.location}
            </span>
          </div>

          {/* Right: Desktop minimal navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 md:flex lg:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 text-[11px] tracking-[0.12em] uppercase transition-colors duration-300 ${
                    isActive
                      ? "text-[#F5F5F5]"
                      : "text-[#888888] hover:text-[#F5F5F5]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="absolute right-0 -bottom-0.5 left-0 h-px bg-[#F5F5F5]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Mobile compact menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center text-[#F5F5F5] transition-opacity duration-300 hover:opacity-70 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile full-screen monochrome navigation overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0A0A0A] px-6 pt-28 pb-10 md:hidden"
          >
            <nav aria-label="Mobile primary navigation" className="flex flex-col">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.04 * idx,
                      ease: EDITORIAL_EASE,
                    }}
                    className={`flex items-baseline justify-between border-b border-[#252525] py-5 font-display text-3xl font-light tracking-[-0.01em] uppercase transition-colors ${
                      isActive ? "text-[#F5F5F5]" : "text-[#888888]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-[11px] tracking-[0.14em] text-[#666666]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="flex flex-col gap-2 border-t border-[#252525] pt-6">
              <p className="text-[11px] tracking-[0.14em] text-[#888888] uppercase">
                {SITE_CONFIG.location}
              </p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-sm text-[#F5F5F5] underline decoration-[#252525] underline-offset-4"
              >
                {SITE_CONFIG.emailDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
