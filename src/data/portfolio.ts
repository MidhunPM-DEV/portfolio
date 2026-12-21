export interface NavItem {
  label: string;
  href: `#${string}`;
  id: string;
}

export interface ExpertiseGroup {
  index: string;
  category: string;
  summary: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  status: "Placeholder";
  description: string;
  details: string;
  stack: string[];
  image: string;
  imageAlt: string;
  projectUrl: string;
  repoUrl: string;
  aspect: "landscape" | "wide";
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

/**
 * Single source of truth for all portfolio content.
 * Replace placeholder images in /public/images and update URLs/copy below.
 */
export const SITE_CONFIG = {
  brand: "MIDHUN PM",
  name: "Midhun PM",
  role: "Flutter Developer & Software Developer",
  location: "BASED IN KERALA, INDIA",
  locationShort: "Kerala, India",
  availability: "Available for select projects & collaborations",
  portraitSrc: "/images/midhun-portrait.jpg",
  portraitAlt: "Black-and-white editorial studio portrait of Midhun PM.",
  heroHeadlineLine1: "MIDHUN PM",
  heroHeadlineLine2: "SOFTWARE DEVELOPER",
  heroIntro:
    "Building thoughtful mobile experiences and modern digital products through code, creativity and technology.",
  seoDescription:
    "Portfolio of Midhun PM — Flutter Developer & Software Developer based in Kerala, India. Building cross-platform mobile apps, modern web experiences, and digital products.",
  email: "midhun@example.com",
  emailDisplay: "midhun@example.com",
  copyrightYear: "2026",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "HOME", href: "#home", id: "home" },
  { label: "ABOUT", href: "#about", id: "about" },
  { label: "EXPERTISE", href: "#expertise", id: "expertise" },
  { label: "WORK", href: "#work", id: "work" },
  { label: "CONTACT", href: "#contact", id: "contact" },
];

export const ABOUT_CONTENT = {
  eyebrow: "ABOUT",
  index: "01",
  lead: "Turning ideas into functional, well-crafted digital products across mobile and the web.",
  paragraphs: [
    "I am a software developer based in Kerala, India with a strong foundation in Flutter and Dart — focused on building responsive, maintainable cross-platform mobile applications with clean architecture and thoughtful interaction.",
    "Over time, my work expanded naturally beyond mobile into modern web development with Next.js, React, TypeScript, and Tailwind CSS. Today, I pair strong engineering fundamentals with AI-assisted workflows to move from concept to polished product with clarity and speed.",
  ],
  details: [
    { label: "DISCIPLINE", value: "Flutter & Software Development" },
    { label: "LOCATION", value: "Kerala, India" },
    { label: "FOCUS", value: "Mobile Apps, Web Products & AI Workflows" },
    { label: "APPROACH", value: "Minimal, Maintainable & Detail-Oriented" },
  ],
} as const;

export const EXPERTISE_GROUPS: ExpertiseGroup[] = [
  {
    index: "01",
    category: "MOBILE DEVELOPMENT",
    summary:
      "Cross-platform iOS and Android applications built with clean state architecture, reliable API layers, and tactile interface polish.",
    skills: [
      "Flutter",
      "Dart",
      "Firebase",
      "REST APIs",
      "State Management",
    ],
  },
  {
    index: "02",
    category: "WEB DEVELOPMENT",
    summary:
      "Fast, accessible, editorial-grade web applications crafted with modern React frameworks and strongly typed interfaces.",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
    ],
  },
  {
    index: "03",
    category: "TOOLS & WORKFLOW",
    summary:
      "Structured collaboration, interface systems, and modern AI-assisted development practices that accelerate iteration without sacrificing craft.",
    skills: [
      "Git",
      "GitHub",
      "Figma",
      "VS Code",
      "Claude Code",
      "AI-assisted development",
    ],
  },
];

/**
 * Placeholder case studies — replace title, description, stack, images,
 * and URLs with real projects when ready. No fabricated clients or metrics.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "mobile-case-study",
    index: "01",
    title: "Mobile App Slot",
    category: "MOBILE APPLICATION",
    year: "TEMPLATE",
    status: "Placeholder",
    description:
      "Reserved showcase slot for a cross-platform Flutter application. Replace this entry with your app overview, architecture notes, and real device screenshots.",
    details:
      "Use this case study slot to present a Flutter mobile build — covering problem framing, state management approach, Firebase or REST API integration, and interface screenshots. Edit this item directly in src/data/portfolio.ts.",
    stack: ["Flutter", "Dart", "Firebase", "REST APIs", "State Management"],
    image: "/images/project-mobile.jpg",
    imageAlt:
      "Monochrome flat-lay placeholder mockup of two matte black smartphones on dark textured stone.",
    projectUrl: "#contact",
    repoUrl: "#contact",
    aspect: "wide",
  },
  {
    id: "web-case-study",
    index: "02",
    title: "Web Experience Slot",
    category: "WEB APPLICATION",
    year: "TEMPLATE",
    status: "Placeholder",
    description:
      "Reserved showcase slot for a modern web application or digital product built with Next.js, React, TypeScript, and Tailwind CSS.",
    details:
      "Use this slot to document a web product — layout system, responsiveness across devices, performance considerations, and live deployment link. Swap public/images/project-web.jpg with your actual project screenshot.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/images/project-web.jpg",
    imageAlt:
      "Minimalist monochrome studio photograph placeholder of a dark aluminum laptop displaying an architectural layout.",
    projectUrl: "#contact",
    repoUrl: "#contact",
    aspect: "landscape",
  },
  {
    id: "workflow-case-study",
    index: "03",
    title: "Digital Product & Tooling Slot",
    category: "UI SYSTEM / AI WORKFLOW",
    year: "TEMPLATE",
    status: "Placeholder",
    description:
      "Reserved showcase slot for a developer utility, component system, or AI-assisted digital product built from concept to working software.",
    details:
      "Use this slot to highlight how you combine interface design, clean code structure, and AI-assisted workflows to ship focused digital tools. Update src/data/portfolio.ts and public/images/project-system.jpg when ready.",
    stack: ["TypeScript", "Figma", "Claude Code", "GitHub"],
    image: "/images/project-system.jpg",
    imageAlt:
      "Abstract monochrome architectural macro composition of modular matte black and frosted glass forms.",
    projectUrl: "#contact",
    repoUrl: "#contact",
    aspect: "landscape",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GITHUB",
    handle: "github.com/your-username",
    href: "https://github.com/",
  },
  {
    label: "LINKEDIN",
    handle: "linkedin.com/in/your-profile",
    href: "https://www.linkedin.com/",
  },
  {
    label: "INSTAGRAM",
    handle: "@your-handle",
    href: "https://www.instagram.com/",
  },
];
