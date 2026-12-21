"use client";

import { useSyncExternalStore } from "react";

const TIME_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function getKeralaTimeParts() {
  const formatted = TIME_FORMATTER.format(new Date());
  const [hour = "00", minute = "00"] = formatted.split(":");
  return `${hour}:${minute}`;
}

function subscribe(callback: () => void) {
  // Align updates to the next second boundary for crisp live feel
  const interval = window.setInterval(callback, 15_000);
  return () => window.clearInterval(interval);
}

function getSnapshot() {
  return getKeralaTimeParts();
}

function getServerSnapshot() {
  return null;
}

interface KeralaClockProps {
  className?: string;
}

export function KeralaClock({ className = "" }: KeralaClockProps) {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap ${className}`}
      aria-label={time ? `Current time in Kerala, India: ${time} IST` : "Kerala, India"}
    >
      <span>KERALA, IN</span>
      {time && (
        <>
          <span aria-hidden="true" className="text-[#555555]">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5 tabular-nums text-[#F5F5F5]/90">
            <span
              aria-hidden="true"
              className="clock-pulse h-1 w-1 rounded-full bg-[#F5F5F5]/75"
            />
            <span>{time}</span>
            <span className="text-[#888888]">IST</span>
          </span>
        </>
      )}
    </span>
  );
}
