# Midhun PM — Personal Developer Portfolio

Minimalist, monochromatic editorial developer portfolio built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Motion**, and **Lucide React**.

## Project Structure

```text
public/images/
  midhun-portrait.jpg   # Hero B&W studio portrait (3:4 recommended)
  project-mobile.jpg    # Placeholder image for project slot 01
  project-web.jpg       # Placeholder image for project slot 02
  project-system.jpg    # Placeholder image for project slot 03

src/
  app/
    globals.css         # Monochrome design tokens & editorial utility styles
    layout.tsx          # Outfit + Inter fonts, SEO metadata, viewport config
    page.tsx            # Main portfolio composition
  components/
    Header.tsx          # Fixed minimal header, active section indicator & mobile drawer
    Hero.tsx            # Full-screen reference-inspired hero with portrait & display headline
    About.tsx           # Editorial biography & specification list
    Expertise.tsx       # Pure typographic skills index (no percentage bars)
    Work.tsx            # Asymmetric project archive with preview modal
    ProjectModal.tsx    # Slide-over project detail drawer
    Contact.tsx         # Closing CTA, email copy button, socials & footer
    MotionPrimitives.tsx# Reusable Motion wrappers respecting prefers-reduced-motion
  data/
    portfolio.ts        # Single source of truth for all text, links, and projects
```

## Customizing Your Content

1. **Portrait photo**: Replace `public/images/midhun-portrait.jpg` with your own high-contrast 3:4 portrait photograph. The CSS automatically applies a refined monochrome filter (`grayscale(100%) contrast(1.06)`) and subtle bottom scrim for headline legibility.
2. **Identity, bio, skills & contact links**: Edit `src/data/portfolio.ts` (email, GitHub, LinkedIn, Instagram handles, and copy).
3. **Projects**: Replace the placeholder entries in `PROJECTS` inside `src/data/portfolio.ts` and swap the images in `public/images/project-*.jpg`.

## Development

```bash
npm run dev      # Start local dev server at http://localhost:3000
npm run build    # Create production build
npm run lint     # Run ESLint checks
```
