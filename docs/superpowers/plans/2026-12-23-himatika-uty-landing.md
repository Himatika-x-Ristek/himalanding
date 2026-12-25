# HIMATIKA UTY Company Profile (3D Parallax) Implementation Plan

> **For agentic workers:** Implementing directly in this session using React + Vite + TypeScript + Tailwind CSS + Native GPU CSS 3D Parallax (`requestAnimationFrame` + CSS custom properties + `translate3d`/`rotateX`/`rotateY`).

**Goal:** Build the official Company Profile landing page for **HIMATIKA UTY (Kabinet Resainnance)** with an editorial academic visual system (inspired by UNIVET, Eduvibe, and CJE references), 60fps layered 3D parallax Hero using the real UTY Campus 1 building cutout, and a single separated data file (`src/data/himatikaData.ts`) with clean placeholders for unverified fields.

**Architecture:** Single-page Vite + React + TypeScript application styled with Tailwind CSS and semantic UTY design tokens (`src/styles/tokens.css`). All scroll and pointer parallax state runs through two GPU-only hooks (`useParallaxScroll`, `useTilt3D`) that write transforms without React re-renders per frame and degrade gracefully on touch devices and `prefers-reduced-motion`. All copy, verified HIMATIKA UTY facts, and structured `[PLACEHOLDER: ...]` fields live in `src/data/himatikaData.ts`.

**Tech Stack:** React 19, Vite 6, TypeScript 5, Tailwind CSS 4 (`@tailwindcss/vite`), `lucide-react`, Vitest (lightweight unit checks for parallax math and data contract).

## Global Constraints
- Anti-hallucination: only verified HIMATIKA UTY facts (founded 18 Juni 2007, Visi/Misi, 6 divisions, documented prokers, official socials/email/address) + user-supplied Kabinet `Resainnance` and 3 UTY campus photos. Every unverified detail uses `[PLACEHOLDER: ...]`.
- Performance: 60fps GPU-accelerated `transform`/`opacity` only; zero layout thrashing; single passive scroll listener with RAF lerp.
- Accessibility: WCAG AA 4.5:1 contrast, 44x44px minimum touch targets, semantic HTML landmarks, keyboard focus rings, full `prefers-reduced-motion: reduce` support.
- Visual discipline (`design-taste-frontend` + `ui-ux-pro-max`): light editorial body (`#FFFFFF` / `#F8FAFC`), UTY deep blue (`#15325C`), warm gold accent (`#EAB308`), no neon/purple AI slop, no emoji icons, clean SVG icons only.

## Review Focus
- `prefers-reduced-motion: reduce` must freeze all scroll/pointer parallax transforms to neutral (`0px`, `0deg`) while keeping every layer visible and aligned.
- Touch/mobile viewports (`<= 768px` or `pointer: coarse`) must disable pointer tilt and prevent horizontal overflow (`overflow-x: hidden`).
- Hero behind-subject typography (`HIMATIKA`) must stay legible behind the UTY building cutout at both desktop (`1440px`) and mobile (`390px`) widths without clipping the building roof or CTA.
- Missing/unverified fields in `himatikaData.ts` must render cleanly as styled placeholders without broken layouts or empty boxes.
- Interactive controls (mobile nav drawer, program category/item tabs, division detail toggle) must be keyboard accessible and have visible focus states.

---

### Task 1: Process UTY Building Assets & Sky Cutout
**Files:**
- Create: `public/images/uty-campus-wide.jpg`
- Create: `public/images/uty-campus-cutout.png` (transparent sky above roofline for behind-text Hero 3D parallax)
- Create: `public/images/uty-campus-angle.jpg`
- Create: `public/images/uty-campus-modern.jpg`
- [ ] Copy all 3 uploaded UTY campus images into `public/images/`.
- [ ] Generate a crisp transparent-sky PNG cutout of `uty-campus-wide.jpg` (feathered edge along the roofline) and inspect it visually via `read_file` to verify clean masking.

### Task 2: Scaffold Vite + React + TypeScript + Tailwind + Tokens
**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`, `src/styles/tokens.css`, `src/index.css`
- [ ] Initialize minimal Vite React TS project with `lucide-react`, `@tailwindcss/vite`, and `vitest`.
- [ ] Configure Google Fonts (`Plus Jakarta Sans` + `Fraunces` for editorial serif headline accent matching UNIVET, clean readable weights) in `index.html`.
- [ ] Define semantic CSS tokens in `src/styles/tokens.css`.

### Task 3: Separated Data Module & 3D Parallax Engine + Tests
**Files:**
- Create: `src/data/himatikaData.ts`
- Create: `src/hooks/parallaxMath.ts` (pure clamp/lerp/tilt math)
- Create: `src/hooks/useParallaxScroll.ts`
- Create: `src/hooks/useTilt3D.ts`
- Test: `src/hooks/parallaxMath.test.ts`
- [ ] Implement pure parallax/tilt math helpers and verify with Vitest unit tests (including reduced-motion and clamping edge cases).
- [ ] Implement `useParallaxScroll` (RAF-smoothed scroll progress + subtle pointer offset written to CSS custom properties) and `useTilt3D` (pointer tilt with touch & reduced-motion guard).
- [ ] Author `src/data/himatikaData.ts` containing all verified HIMATIKA UTY data, Kabinet Resainnance, and clean `[PLACEHOLDER: ...]` entries.

### Task 4: Build Page Sections (6 Core Sections + Navbar)
**Files:**
- Create: `src/components/Navbar.tsx`
- Create: `src/components/HeroParallax.tsx`
- Create: `src/components/AboutSection.tsx`
- Create: `src/components/DivisionsSection.tsx`
- Create: `src/components/ProgramsSection.tsx`
- Create: `src/components/GallerySection.tsx`
- Create: `src/components/ContactFooter.tsx`
- Create: `src/components/PlaceholderMedia.tsx`
- Create: `src/App.tsx`
- [ ] Build `Navbar`: transparent over Hero transitioning to crisp frosted white on scroll, UTY/HIMATIKA logo slot, anchor links, gold CTA button, accessible mobile menu.
- [ ] Build `HeroParallax`: 4-layer 3D depth stack (Layer 0 deep academic blue sky + subtle architectural grid, Layer 1 giant `HIMATIKA` typography behind building, Layer 2 real UTY Campus 1 transparent-sky cutout foreground, Layer 3 crisp editorial headline + Kabinet Resainnance + CTAs + curved transition & quick-access strip).
- [ ] Build `AboutSection`: Eduvibe-style asymmetric collage using the 2 other real UTY campus photos with differential scroll depth + verified 2007 history, Visi, 4 Misi, and placeholder stats card.
- [ ] Build `DivisionsSection`: CJE-style split layout (deep blue Kabinet Resainnance anchor card + 6 interactive division cards with subtle 3D mouse tilt and expandable proker summary).
- [ ] Build `ProgramsSection`: Deep blue editorial band with interactive program tabs (MABORA, HIMAPODS, HiLearns, HiCamp, Seminar Nasional, Dies Natalis & Mubes) + depth-layered preview + timeline agenda.
- [ ] Build `GallerySection`: Eduvibe-style fanned 3D photo gallery cards responding to scroll/hover + achievements/prestasi placeholder strip.
- [ ] Build `ContactFooter`: Dark navy footer with verified UTY Campus 1 address, email `himatikauty@gmail.com`, official Instagram/YouTube/Website links, and placeholder slots for LinkedIn/Sekretariat/CP.

### Task 5: Verification & Visual QA
- [ ] Run `npm test` (Vitest) and `npm run build` (TypeScript + Vite production bundle).
- [ ] Launch local dev server and inspect desktop (`1440px`) and mobile (`390px`) layouts and scroll parallax behavior.
- [ ] Report complete list of `[PLACEHOLDER: ...]` fields in `src/data/himatikaData.ts` for easy user fill-in.
