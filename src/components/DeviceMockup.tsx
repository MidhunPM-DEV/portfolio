import Image from "next/image";
import type { ProjectItem } from "@/data/portfolio";

interface DeviceMockupProps {
  project: ProjectItem;
}

export function DeviceMockup({ project }: DeviceMockupProps) {
  if (project.deviceType === "mobile") {
    return (
      <div className="relative flex w-full flex-col items-center justify-center border border-border bg-[#0F0F0F] px-6 py-14 sm:px-12 sm:py-20 lg:py-24">
        <span className="absolute top-4 left-5 text-[10px] tracking-[0.18em] text-[#666666] uppercase">
          MOBILE STAGE / 9:19.5
        </span>
        <span className="absolute top-4 right-5 text-[10px] tracking-[0.18em] text-[#666666] uppercase">
          {project.status}
        </span>

        {/* Sculptural matte monochrome dual-phone stage */}
        <div className="flex w-full max-w-[780px] flex-col items-center justify-center gap-10 md:flex-row md:items-start md:gap-12 lg:gap-16">
          {/* Primary Phone Frame */}
          <div className="relative w-full max-w-[270px] rounded-[2.2rem] border border-[#343434] bg-[#0A0A0A] p-2.5 shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
            {/* Minimal earpiece notch */}
            <div className="mx-auto mb-2.5 h-1.5 w-16 rounded-full bg-[#1F1F1F]" />
            <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[1.55rem] border border-[#222222] bg-[#111111]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="270px"
                className="editorial-monochrome object-cover object-left"
              />
            </div>
            <div className="mx-auto mt-2.5 h-1 w-20 rounded-full bg-[#2A2A2A]" />
          </div>

          {/* Secondary Offset Phone Frame */}
          <div className="relative hidden w-full max-w-[250px] rounded-[2.2rem] border border-[#2A2A2A] bg-[#0A0A0A] p-2.5 shadow-[0_28px_80px_rgba(0,0,0,0.75)] md:mt-16 md:block">
            <div className="mx-auto mb-2.5 h-1.5 w-14 rounded-full bg-[#1F1F1F]" />
            <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[1.55rem] border border-[#222222] bg-[#111111]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="250px"
                className="editorial-monochrome object-cover object-right"
              />
            </div>
            <div className="mx-auto mt-2.5 h-1 w-16 rounded-full bg-[#242424]" />
          </div>
        </div>

        <p className="mt-10 text-center text-[11px] tracking-[0.14em] text-[#666666] uppercase">
          Replace with real iOS / Android captures in public/images/
        </p>
      </div>
    );
  }

  if (project.deviceType === "web") {
    return (
      <div className="relative flex w-full flex-col items-center justify-center border border-border bg-[#0F0F0F] px-5 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-24">
        <span className="absolute top-4 left-5 text-[10px] tracking-[0.18em] text-[#666666] uppercase">
          DESKTOP VIEWPORT / 16:10
        </span>
        <span className="absolute top-4 right-5 text-[10px] tracking-[0.18em] text-[#666666] uppercase">
          {project.status}
        </span>

        {/* Architectural anodized browser window mockup */}
        <div className="w-full max-w-[1040px] border border-[#2F2F2F] bg-[#0A0A0A] shadow-[0_36px_100px_rgba(0,0,0,0.85)]">
          {/* Minimal monochrome browser bar */}
          <div className="flex items-center justify-between border-b border-[#252525] px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#3A3A3A]" />
              <span className="h-2 w-2 rounded-full bg-[#2A2A2A]" />
              <span className="h-2 w-2 rounded-full bg-[#1E1E1E]" />
            </div>
            <div className="hidden border border-[#222222] px-6 py-1 text-[10px] tracking-[0.14em] text-[#666666] uppercase sm:block">
              midhunpm.dev / {project.id}
            </div>
            <div className="w-10 text-right text-[10px] tracking-[0.12em] text-[#555555]">
              {project.index}
            </div>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111111]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 1040px"
              className="editorial-monochrome object-cover"
            />
          </div>
        </div>

        {/* Minimal laptop base plinth accent */}
        <div
          aria-hidden="true"
          className="h-2 w-[92%] max-w-[1120px] border-x border-b border-[#2B2B2B] bg-[#141414]"
        />

        <p className="mt-8 text-center text-[11px] tracking-[0.14em] text-[#666666] uppercase">
          Swap public/images/project-web.jpg with your live web screenshot
        </p>
      </div>
    );
  }

  return (
    <div className="relative flex w-full flex-col items-center justify-center border border-border bg-[#0F0F0F] px-5 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-24">
      {/* Subtle architectural corner crop marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-4 h-4 w-4 border-t border-l border-[#444444]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-4 h-4 w-4 border-t border-r border-[#444444]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b border-l border-[#444444]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b border-r border-[#444444]"
      />

      <div className="w-full max-w-[1040px] border border-[#2A2A2A] bg-[#0A0A0A] p-3 sm:p-5">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111111]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 1040px"
            className="editorial-monochrome object-cover"
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.16em] text-[#777777] uppercase">
          <span>
            FIG. {project.index} — {project.category}
          </span>
          <span>{project.status}</span>
        </div>
      </div>
    </div>
  );
}
