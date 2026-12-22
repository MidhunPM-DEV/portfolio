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

export interface ArchitectureNote {
  index: string;
  heading: string;
  body: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  status: "Placeholder";
  deviceType: "mobile" | "web" | "system";
  role: string;
  description: string;
  details: string;
  overview: string;
  deliverables: string[];
  architectureNotes: ArchitectureNote[];
  checklist: string[];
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
    deviceType: "mobile",
    role: "Flutter & Mobile Architecture",
    description:
      "Reserved showcase slot for a cross-platform Flutter application. Replace this entry with your app overview, architecture notes, and real device screenshots.",
    details:
      "Use this case study slot to present a Flutter mobile build — covering problem framing, state management approach, Firebase or REST API integration, and interface screenshots. Edit this item directly in src/data/portfolio.ts.",
    overview:
      "Placeholder case study template tailored for a production Flutter & Dart mobile build. Replace this copy with the problem statement, target audience, and constraints once you select the app you want to feature.",
    deliverables: [
      "iOS & Android App",
      "State Architecture",
      "API & Data Layer",
      "UI Motion Polish",
    ],
    architectureNotes: [
      {
        index: "01",
        heading: "Feature-First Structure",
        body: "Document how you organize screens, controllers, repositories, and shared widgets so reviewers can immediately gauge maintainability and separation of concerns.",
      },
      {
        index: "02",
        heading: "State Management & Networking",
        body: "Note your chosen state pattern (Riverpod, BLoC, Provider, etc.), how REST API or Firebase calls are typed and cached, and how loading/error states are handled gracefully.",
      },
      {
        index: "03",
        heading: "Performance & Native Polish",
        body: "Highlight responsive breakpoints, smooth 60fps list rendering, offline considerations, and platform-appropriate navigation or gestures across Android and iOS.",
      },
    ],
    checklist: [
      "Replace title, overview, and stack in src/data/portfolio.ts",
      "Swap public/images/project-mobile.jpg with real app screenshots",
      "Add real live store or GitHub repository URLs",
    ],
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
    deviceType: "web",
    role: "Frontend & UI Engineering",
    description:
      "Reserved showcase slot for a modern web application or digital product built with Next.js, React, TypeScript, and Tailwind CSS.",
    details:
      "Use this slot to document a web product — layout system, responsiveness across devices, performance considerations, and live deployment link. Swap public/images/project-web.jpg with your actual project screenshot.",
    overview:
      "Placeholder case study template designed for a modern Next.js and React web build. Outline the product goal, user flows, design system choices, and technical trade-offs once your real project details are ready.",
    deliverables: [
      "Responsive Web App",
      "Component System",
      "SEO & Metadata",
      "Motion Choreography",
    ],
    architectureNotes: [
      {
        index: "01",
        heading: "App Router & Rendering Strategy",
        body: "Explain how Server and Client Components are balanced to keep bundles lean while enabling rich interactivity where users actually need it.",
      },
      {
        index: "02",
        heading: "Type Safety & Design Tokens",
        body: "Describe your TypeScript data modeling, reusable UI primitives, and Tailwind CSS token setup that keep typography, spacing, and contrast consistent.",
      },
      {
        index: "03",
        heading: "Accessibility & Speed",
        body: "Summarize keyboard navigation, semantic landmarks, reduced-motion support, and image optimization decisions across desktop and mobile viewports.",
      },
    ],
    checklist: [
      "Replace title, overview, and stack in src/data/portfolio.ts",
      "Swap public/images/project-web.jpg with a desktop screenshot",
      "Point projectUrl and repoUrl to the live deployment and source",
    ],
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
    deviceType: "system",
    role: "Product Engineering & Systems",
    description:
      "Reserved showcase slot for a developer utility, component system, or AI-assisted digital product built from concept to working software.",
    details:
      "Use this slot to highlight how you combine interface design, clean code structure, and AI-assisted workflows to ship focused digital tools. Update src/data/portfolio.ts and public/images/project-system.jpg when ready.",
    overview:
      "Placeholder case study template suited for a design system, CLI utility, internal tool, or AI-assisted workflow project. Detail the problem it removes and how you structured it to stay simple and reliable.",
    deliverables: [
      "System Architecture",
      "Reusable Primitives",
      "Workflow Automation",
      "Technical Docs",
    ],
    architectureNotes: [
      {
        index: "01",
        heading: "Problem Framing & Scope",
        body: "Capture the repetitive friction point or design inconsistency the tool solves and the deliberate constraints that kept the interface minimal.",
      },
      {
        index: "02",
        heading: "Modular Component & Token Layer",
        body: "Document how primitives, utilities, or prompt/code templates compose together without coupling business logic to presentation.",
      },
      {
        index: "03",
        heading: "AI-Assisted Iteration Workflow",
        body: "Show how you pair tools like Claude Code with manual code review, type checking, and linting to move quickly while preserving code quality.",
      },
    ],
    checklist: [
      "Replace title, overview, and stack in src/data/portfolio.ts",
      "Swap public/images/project-system.jpg with diagrams or UI captures",
      "Link to documentation, package, or GitHub repository",
    ],
    stack: ["TypeScript", "Figma", "Claude Code", "GitHub"],
    image: "/images/project-system.jpg",
    imageAlt:
      "Abstract monochrome architectural macro composition of modular matte black and frosted glass forms.",
    projectUrl: "#contact",
    repoUrl: "#contact",
    aspect: "landscape",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.id === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectItem;
  next: ProjectItem;
} {
  const index = PROJECTS.findIndex((project) => project.id === slug);
  const safeIndex = index === -1 ? 0 : index;
  const prev = PROJECTS[(safeIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(safeIndex + 1) % PROJECTS.length];
  return { prev, next };
}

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

export const MARQUEE_ITEMS = [
  "FLUTTER",
  "DART",
  "NEXT.JS",
  "TYPESCRIPT",
  "AI WORKFLOWS",
] as const;
