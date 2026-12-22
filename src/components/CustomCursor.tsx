"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

type CursorMode = "default" | "link" | "label";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState("");

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Crisp fast spring for dot/label pill
  const cursorX = useSpring(rawX, { stiffness: 520, damping: 38, mass: 0.35 });
  const cursorY = useSpring(rawY, { stiffness: 520, damping: 38, mass: 0.35 });

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)"
    );

    const applyPreference = () => {
      const active = mediaQuery.matches;
      setEnabled(active);
      document.documentElement.classList.toggle("has-custom-cursor", active);
    };

    applyPreference();
    mediaQuery.addEventListener("change", applyPreference);

    return () => {
      mediaQuery.removeEventListener("change", applyPreference);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: PointerEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");

      if (labelled) {
        const text = labelled.getAttribute("data-cursor") ?? "";
        if (text) {
          setMode("label");
          setLabel(text);
          return;
        }
      }

      const interactive = target?.closest("a, button, [role='button']");
      if (interactive) {
        setMode("link");
        setLabel("");
        return;
      }

      setMode("default");
      setLabel("");
    };

    const handleLeave = () => {
      setVisible(false);
    };

    const handleEnter = () => {
      setVisible(true);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const isLabel = mode === "label";
  const isLink = mode === "link";
  const size = isLabel ? 78 : isLink ? 38 : 9;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: cursorX, y: cursorY }}
      className={`pointer-events-none fixed top-0 left-0 z-[95] -translate-x-1/2 -translate-y-1/2 ${
        isLabel ? "" : "mix-blend-difference"
      }`}
    >
      <motion.div
        animate={{
          width: size,
          height: size,
          opacity: visible ? 1 : 0,
          backgroundColor: isLabel
            ? "#F5F5F5"
            : isLink
              ? "rgba(245, 245, 245, 0)"
              : "#F5F5F5",
          borderWidth: isLink ? 1 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 420,
          damping: 32,
          mass: 0.4,
        }}
        className="flex items-center justify-center rounded-full border-foreground"
      >
        <motion.span
          animate={{
            opacity: isLabel ? 1 : 0,
            scale: isLabel ? 1 : 0.65,
          }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="text-[10px] font-medium tracking-[0.16em] text-background uppercase select-none"
        >
          {label}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
