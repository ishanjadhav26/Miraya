# Miraya — Complete Developer Resource File

> A single reference document containing everything a developer needs to clone, understand, and rebuild the Miraya emotional clarity app landing page from scratch.

---

## 1. Project Overview

**Miraya** is a pre-launch marketing landing page for an emotional wellness / heartbreak recovery app. It is a **single-page application** with no backend, no routing, and no authentication — purely a premium static marketing site with scroll-driven animations.

**Live Dev URL:** `http://localhost:5173/`  
**Page Title:** "Animate UI Black Lines" (Figma Make export title)  
**Design Tone:** Calm, premium, editorial — inspired by high-end wellness brands.

---

## 2. Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | **React** | 18.3.1 |
| Build Tool | **Vite** | 6.3.5 |
| Styling | **Tailwind CSS v4** (via `@tailwindcss/vite`) | 4.1.12 |
| Animation | **Motion (Framer Motion)** (`motion/react`) | 12.23.24 |
| Icons | **Lucide React** | 0.487.0 |
| Language | **TypeScript** | — |
| UI Primitives | **Radix UI** (full suite, unused in main page but scaffolded) | various |
| Package Manager | **npm** | — |

---

## 3. Setup & Run

```bash
# 1. Clone / copy the project folder
cd "miraya site/Mirayawebsite-main"

# 2. Install dependencies
npm install

# 3. Run dev server
npm run dev
# → Opens at http://localhost:5173/

# 4. Build for production
npm run build
```

**Node version:** Any modern LTS (18+) works.

---

## 4. Folder Structure

```
Mirayawebsite-main/
├── index.html                    # Root HTML shell
├── vite.config.ts                # Vite config (Tailwind plugin + figma asset resolver)
├── postcss.config.mjs            # PostCSS config
├── package.json                  # All dependencies
│
└── src/
    ├── main.tsx                  # React entry point — mounts <App />
    │
    ├── app/
    │   ├── App.tsx               # Root component — assembles all sections
    │   └── components/
    │       ├── Navbar.tsx
    │       ├── HeroSection.tsx
    │       ├── HeartbreakSection.tsx
    │       ├── WhatIsMirayaSection.tsx
    │       ├── HardestMomentsSection.tsx
    │       ├── HowItHelpsSection.tsx
    │       ├── FeaturesSection.tsx
    │       ├── CTASection.tsx        # Also exports Footer
    │       ├── AnimatedPath.tsx      # Reusable scroll-driven SVG path animator
    │       ├── Button.tsx            # Generic button component
    │       ├── figma/
    │       │   └── ImageWithFallback.tsx
    │       └── ui/                   # Full Radix UI + shadcn component library (scaffolded)
    │           └── *.tsx             # 47 components (accordion, button, card, etc.)
    │
    ├── imports/                      # All static image assets
    │   ├── figure1.png               # Silhouette figure for Hero section
    │   ├── spiral-lines.png          # Animated spiral background for Hero
    │   ├── thoughts-loop.png         # Heartbreak card icon
    │   ├── emotions-spike.png        # Heartbreak card icon
    │   ├── future-unclear.png        # Heartbreak card icon
    │   ├── self-trust.png            # Heartbreak card icon
    │   └── miraya_framework.md       # Internal design spec document
    │
    ├── styles/
    │   ├── index.css                 # Main entry CSS (imports below)
    │   ├── fonts.css                 # Google Fonts import
    │   ├── tailwind.css              # Tailwind base import
    │   └── theme.css                 # Full CSS custom property design token system
    │
    └── lib/
        └── utils.ts                  # `cn()` helper (clsx + tailwind-merge)
```

---

## 5. Design System

### 5.1 Color Palette

| Token | Value | Usage |
|---|---|---|
| `#F2F0EC` | Warm off-white (cream) | Hero bg, Heartbreak section bg |
| `#F9F9FB` | Cool near-white | What is Miraya bg, How it Helps bg |
| `#0d0d0d` | Near-black | All heading text |
| `#7c5cbf` | Medium purple | Brand accent, CTA buttons, icons, line animation |
| `#a58be3` | Light purple | CTA section italic brand name |
| `#666666` | Mid grey | Body copy |
| `#888888` | Light grey | Subtle labels, captions |
| `#0d0d0d` (bg) | Dark section | CTA section background |
| `#050505` | Near-black | Footer background |

### 5.2 Typography

**Loaded via Google Fonts** (in `src/styles/fonts.css`):

```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&family=Caveat:wght@400;500;600&display=swap');
```

| Font | Usage |
|---|---|
| **Playfair Display** | All headings (`h1`, `h2`, `h3`), section titles |
| **Inter** | All body copy, descriptions, labels, UI text |
| **Caveat** | Navbar logo "Miraya" only |

**Key typography rules:**
- Headings: `letterSpacing: "-0.02em"`, `lineHeight: 1.1`
- Italic serif spans used for brand name and emotional emphasis words
- Purple italic = `text-[#7c5cbf] italic font-normal`

### 5.3 Spacing & Radius

- Section vertical padding: `py-32` (128px top/bottom)
- Card border radius: `rounded-[24px]` to `rounded-[32px]`
- Shadows: `shadow-[0_8px_30px_rgb(0,0,0,0.04)]` (very subtle)
- Hover shadow: `shadow-[0_20px_40px_rgb(0,0,0,0.06)]`

---

## 6. Animation System

All animations use **Motion (Framer Motion)** via `import { motion, useScroll, useSpring, useTransform } from 'motion/react'`.

### 6.1 Standard Scroll Entrance Pattern

Used across ALL sections for cards and text:

```tsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-10%" }}
  transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
>
```

- `once: true` → fires only on first scroll into view
- `margin: "-10%"` → triggers 10% before element enters viewport
- Easing `[0.16, 1, 0.3, 1]` → custom ease-out spring curve

### 6.2 `AnimatedPath` Component (Scroll-Driven SVG Line)

**File:** `src/app/components/AnimatedPath.tsx`

Draws an SVG path progressively as the user scrolls through a section.

```tsx
// Core logic
const { scrollYProgress } = useScroll({
  target: containerRef,
  offset: ["start 80%", "end 60%"]  // start when 80% in view, end at 60%
});

const pathLength = useSpring(scrollYProgress, {
  stiffness: 100,
  damping: 30,
  restDelta: 0.001
});

// Applied to motion.path:
<motion.path style={{ pathLength }} />
```

**Renders 3 layered paths:**
1. Shadow path 2 (offset x: -3, opacity 0.2)
2. Shadow path 1 (offset y: 2, opacity 0.4)
3. Main path (full opacity)

**Used in:** `HeartbreakSection` (black line, winding S-curve path)

### 6.3 Purple Wave Line (HowItHelpsSection)

Inline in `HowItHelpsSection.tsx`, same pattern as AnimatedPath:

```tsx
const { scrollYProgress } = useScroll({
  target: containerRef,
  offset: ["start 90%", "end 60%"]   // faster completion
});

const pathLength = useSpring(scrollYProgress, {
  stiffness: 200,   // snappier than AnimatedPath
  damping: 20,
  restDelta: 0.001
});
```

**Path data:**  
`"M 0 400 C 150 400, 150 200, 300 200 C 450 200, 450 450, 600 450 C 750 450, 750 300, 900 300 C 1050 300, 1050 100, 1150 100"`  
**ViewBox:** `0 0 1200 550`

### 6.4 Hero Background Animations

- **Spiral image:** Infinite slow rotation + scale oscillation, 20s loop
- **SVG filter:** `feTurbulence` + `feDisplacementMap` = ink-flow distortion on the spiral
- **Figure:** Fade-up entrance, `y: 80 → 0`, delay 0.5s

### 6.5 HeartbreakSection — "Miraya is designed for that state." Text

Text appears only when the black line animation is ~82% complete:

```tsx
const { scrollYProgress } = useScroll({
  target: sectionRef,
  offset: ["start 80%", "end 60%"]
});
const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });
const textOpacity = useTransform(smoothProgress, [0.82, 1], [0, 1]);
const textY = useTransform(smoothProgress, [0.82, 1], [28, 0]);
```

---

## 7. Section-by-Section Breakdown

### Section 1: Navbar
**File:** `Navbar.tsx`  
- Absolutely positioned over Hero, `z-50`
- Logo: "Miraya" in Caveat font, purple
- Links: "How it works" (`#how`), "Safety" (`#safety`), "FAQ" (`#faq`)
- No scroll behaviour, no sticky

---

### Section 2: Hero
**File:** `HeroSection.tsx`  
**Background:** `#F2F0EC` (warm cream)  
**Height:** `h-screen min-h-[800px]`

**3 layers (z-indexed):**
1. **z-0** — Animated spiral PNG with ink-flow SVG filter, infinite rotation
2. **z-10** — Silhouette figure PNG, bottom-anchored, fade-up entrance
3. **z-20** — Text layer: H1, subtitle paragraph, two buttons

**H1:** "We know the replay doesn't stop."  
**Subtitle:** "Miraya helps you slow the spiral, understand what you feel, and find emotional clarity after heartbreak."  
**CTAs:** "Join Early Access" (purple filled), "See How it Works" (white outlined)  
**Bottom-left caption:** "Be among the first to experience Miraya." (fades in at delay 1s)

---

### Section 3: Heartbreak
**File:** `HeartbreakSection.tsx`  
**Background:** `#F2F0EC`  
**Height:** `h-[1200px]` for the animated path container

**Elements:**
- Top-right heading: *"Heartbreak* does not just hurt. It distorts."
- Animated black winding S-curve SVG path (via `<AnimatedPath>`)
- 4 floating white cards along the path (desktop only, staggered `delay` 0.1–0.7s):
  - "Your thoughts loop" — icon: `thoughts-loop.png`
  - "Your emotions spike" — icon: `emotions-spike.png`
  - "Your future starts feeling unclear" — icon: `future-unclear.png`
  - "Your self trust weakens" — icon: `self-trust.png`
- Italic grey caption at bottom: "Miraya is designed for that state." — scroll-triggered fade-in
- Mobile: stacked card list (no path animation)

**Black path data:**  
`"M 400 0 C 200 50, 100 150, 250 250 C 400 350, 900 400, 750 550 C 600 700, 100 750, 250 850 C 400 950, 900 1000, 750 1100 C 600 1150, 500 1150, 500 1200"`  
**ViewBox:** `0 0 1000 1200`

---

### Section 4: What is Miraya?
**File:** `WhatIsMirayaSection.tsx`  
**Background:** `#F9F9FB`  
**ID:** `#about`

**Elements:**
- Section heading with purple accent: "What is *Miraya*?"
- Purple underline bar (width animates 0→64px on scroll)
- 3 white cards (3-column grid):
  - "Guided emotional clarity" — Sparkles icon
  - "Built for heartbreak" — HeartCrack icon
  - "Structured support" — Layers icon
- Pulsing green dot + "Join early access to shape what Miraya becomes"

**Card hover:** Lifts (`-translate-y-1`), adds purple glow shadow, scale icon

---

### Section 5: Hardest Moments
**File:** `HardestMomentsSection.tsx`  
**Background:** White with purple/indigo background radial blurs  
**ID:** `#moments`

**Heading:** "For the *moments* that hit *hardest*"  
**Subtitle body copy**

**4 cards (2-column grid), each with icon + title + description:**
| Title | Icon | Icon Color |
|---|---|---|
| When you want to text them | MessageCircleHeart | Rose |
| When you keep replaying everything | History | Indigo |
| When you feel lost after it ends | MapPinOff | Amber |
| When you blame yourself for it | UserX | Purple |

**Card hover:** Left purple gradient border stripe appears

---

### Section 6: How Miraya Helps
**File:** `HowItHelpsSection.tsx`  
**Background:** `#F9F9FB`

**Top:** "How *Miraya* helps?" heading + "Join Early Access" button (right-aligned)  
**Wave:** Horizontal purple animated SVG wave with 4 dot milestones  
**Dots:** White circle + purple inner circle (spring pop-in animation)  
**Labels** positioned above/below each dot:

| Label | Dot SVG Coords | Direction |
|---|---|---|
| Understand | (300, 200) | Above |
| Slow down | (600, 450) | Below |
| Reframe | (900, 300) | Above |
| Rebuild | (1150, 100) | Below |

---

### Section 7: Features
**File:** `FeaturesSection.tsx`  
**Background:** White  

**Heading:** "Designed with *care*" / "not noise"  
**3 cards:**
- "Evidence based" — BookOpen icon
- "Atmospheric" — Wind icon
- "Intentional" — Target icon

**Bottom disclaimer:** italic grey pill — "Miraya supports reflection and emotional clarity. It does not replace therapy or crisis care."

---

### Section 8: CTA + Footer
**File:** `CTASection.tsx`  
**Background:** `#0d0d0d` (dark), `#050505` (footer)

**CTA:**
- "Accepting Waitlist" badge (green dot)
- H2: "Be the first one to experience *Miraya*"
- Email input + "Join Waitlist" button (inline flex form)
- Purple radial glow background element

**Footer:**
- "*M*iraya." logotype
- Nav links: How it works, Safety, FAQ, Contact, Privacy, Terms
- Copyright line

---

## 8. Static Assets

All in `src/imports/`:

| File | Used In | Purpose |
|---|---|---|
| `figure1.png` | HeroSection | Silhouette person, bottom of hero |
| `spiral-lines.png` | HeroSection | Animated ink spiral background |
| `thoughts-loop.png` | HeartbreakSection | Floating card icon |
| `emotions-spike.png` | HeartbreakSection | Floating card icon |
| `future-unclear.png` | HeartbreakSection | Floating card icon |
| `self-trust.png` | HeartbreakSection | Floating card icon |

> [!IMPORTANT]
> All 4 card icons use `mix-blend-multiply` to blend with the cream background. Use PNGs with transparent or white backgrounds for this effect to work correctly.

---

## 9. Key Implementation Notes

### SVG path animation
- `pathLength` is the core CSS trick: set `strokeDasharray: 1`, `strokeDashoffset: 1 - pathLength` internally by Framer Motion
- Do **not** set `fill` on animated paths — use `fill="none"`
- `strokeLinecap="round"` prevents harsh ends on the animating tip

### Scroll offsets explained
```
offset: ["start 80%", "end 60%"]
         ↑ trigger when top of element hits 80% from top of viewport
                          ↑ complete when bottom of element hits 60%
```

### Floating card positioning (HeartbreakSection)
Cards use `position: absolute`, `top`/`left` as percentage of the 1200px container, with `transform: translate(-50%, -50%) rotate(Xdeg)` for centering and tilt.

### Image blend mode
```tsx
className="mix-blend-multiply opacity-90"
```
This makes white backgrounds of PNGs transparent against the cream section background — no need for transparent PNGs.

### The `cn()` utility
```tsx
import { cn } from "@/lib/utils";
// combines clsx + tailwind-merge to safely merge Tailwind classes
```

---

## 10. vite.config.ts — Custom Plugin

A `figmaAssetResolver` plugin resolves `figma:asset/filename` imports to `src/assets/`:

```ts
function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}
```

Path alias `@` → `./src` is also configured.

---

## 11. Responsive Strategy

- **Mobile-first** Tailwind breakpoints (`md:` = 768px+)
- HeartbreakSection: SVG path hidden on mobile (`hidden md:block`), replaced with stacked card list (`md:hidden`)
- HowItHelpsSection wave: visible only at wider viewports (labels use `overflow-visible`)
- Headings: smaller on mobile (`text-[40px] md:text-[56px]`)
- CTA form: stacked column on mobile, row on `sm:` and up

---

## 12. Cloning Checklist for a Developer

- [ ] Copy all files from `Mirayawebsite-main/`
- [ ] Run `npm install`
- [ ] Ensure all 6 image assets from `src/imports/` are present
- [ ] Google Fonts loads via CDN (requires internet at dev time)
- [ ] Run `npm run dev` → `http://localhost:5173/`
- [ ] For production: `npm run build` → output in `dist/`
- [ ] Deploy `dist/` to any static host (Vercel, Netlify, GitHub Pages)

> [!TIP]
> If deploying to Vercel, add a `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }` to handle SPA routing if you add React Router later.

---

## 13. Page Section Order (App.tsx)

```tsx
<Navbar />
<HeroSection />          // 1. Full-screen hero with spiral
<HeartbreakSection />    // 2. Black animated winding line + cards
<WhatIsMirayaSection />  // 3. 3-column info cards
<HardestMomentsSection/> // 4. 2-column moment cards
<HowItHelpsSection />    // 5. Purple wave with 4 milestones
<FeaturesSection />      // 6. 3 feature cards + disclaimer
<CTASection />           // 7. Dark waitlist signup
<Footer />               // 8. Dark footer
```
