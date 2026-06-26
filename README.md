# Miraya — Emotional Clarity Landing Page

> A premium single-page marketing website for Miraya, an emotional wellness app designed for heartbreak recovery. Features scroll-driven animations, elegant typography, and a calm, editorial design aesthetic.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Design System](#design-system)
- [Animation System](#animation-system)
- [Section Breakdown](#section-breakdown)
- [Key Implementation Details](#key-implementation-details)
- [Development Guidelines](#development-guidelines)
- [Deployment](#deployment)

---

## Project Overview

**Miraya** is a pre-launch marketing landing page for an emotional wellness app focused on heartbreak recovery. This is a **single-page application** with:

- No backend or database
- No routing (single scroll-based page)
- No authentication
- Pure front-end with sophisticated scroll-driven animations

**Design Philosophy:**  
Calm, premium, editorial — inspired by high-end wellness brands with emphasis on emotional clarity and minimalism.

---

## Tech Stack

| Layer | Technology | Version | Purpose |
|---|---|---|---|
| **Framework** | React | 18.3.1 | UI component library |
| **Build Tool** | Vite | 6.3.5 | Fast development & bundling |
| **Styling** | Tailwind CSS v4 | 4.1.12 | Utility-first CSS framework |
| **Animation** | Motion (Framer Motion) | 12.23.24 | Scroll-driven animations |
| **Icons** | Lucide React | 0.487.0 | Icon library |
| **Package Manager** | pnpm | — | Fast, disk-efficient package manager |
| **Language** | TypeScript | — | Type-safe JavaScript |

**Additional Libraries:**
- `clsx` & `tailwind-merge` - Utility class merging
- `@radix-ui/*` - Accessible UI primitives (scaffolded but not actively used)

---

## Quick Start

### Prerequisites

- Node.js 18+ (LTS recommended)
- pnpm (or npm/yarn)

### Installation & Running

```bash
# 1. Install dependencies
pnpm install

# 2. Start development server
# Note: This is a Figma Make project - the dev server runs automatically
# Just save your changes and preview updates in real-time

# 3. Build for production (if needed)
pnpm run build
```

**Development URL:** The preview surface shows your changes in real-time.

---

## Project Structure

```
/
├── src/
│   ├── app/
│   │   ├── App.tsx                      # Main app component - assembles all sections
│   │   └── components/
│   │       ├── Navbar.tsx               # Fixed navigation header
│   │       ├── HeroSection.tsx          # Full-screen hero with spiral animation
│   │       ├── HeartbreakSection.tsx    # Animated black winding path + cards
│   │       ├── WhatIsMirayaSection.tsx  # 3-column feature cards
│   │       ├── HardestMomentsSection.tsx # 4 moment cards in 2-column grid
│   │       ├── HowItHelpsSection.tsx    # Animated purple wave with milestones
│   │       ├── FeaturesSection.tsx      # 3 feature cards + disclaimer
│   │       ├── CTASection.tsx           # Dark CTA + Footer
│   │       ├── AnimatedPath.tsx         # Reusable scroll-driven SVG animator
│   │       └── ui/                      # Radix UI component library (scaffolded)
│   │
│   ├── imports/                         # Static image assets
│   │   ├── figure.png                   # Silhouette figure for hero
│   │   ├── spiral-lines.png             # Animated spiral background
│   │   ├── thoughts-loop.png            # Heartbreak card icon
│   │   ├── emotions-spike.png           # Heartbreak card icon
│   │   ├── future-unclear.png           # Heartbreak card icon
│   │   ├── self-trust.png               # Heartbreak card icon
│   │   └── miraya_project_resource.md   # Original design spec
│   │
│   ├── styles/
│   │   ├── index.css                    # Main CSS entry (imports all)
│   │   ├── fonts.css                    # Google Fonts import
│   │   ├── tailwind.css                 # Tailwind base import
│   │   └── theme.css                    # Custom CSS variables & design tokens
│   │
│   └── lib/
│       └── utils.ts                     # Helper utilities (cn function)
│
├── package.json                         # Dependencies & scripts
├── vite.config.ts                       # Vite configuration
├── postcss.config.mjs                   # PostCSS configuration
└── __figma__entrypoint__.ts             # Auto-generated entry (DO NOT EDIT)
```

---

## Design System

### Color Palette

| Variable | Hex Code | Usage |
|---|---|---|
| `--color-cream` | `#F2F0EC` | Hero bg, Heartbreak section bg (warm off-white) |
| `--color-cool-white` | `#F9F9FB` | What is Miraya bg, How it Helps bg (cool near-white) |
| `--color-near-black` | `#0d0d0d` | All heading text, dark section backgrounds |
| `--color-purple` | `#7c5cbf` | Primary brand color, CTAs, icons, animations |
| `--color-light-purple` | `#a58be3` | CTA section italic brand name |
| `--color-mid-grey` | `#666666` | Body copy text |
| `--color-light-grey` | `#888888` | Subtle labels, captions |
| `--color-dark-bg` | `#0d0d0d` | CTA section background |
| `--color-footer-bg` | `#050505` | Footer background |

### Typography

**Fonts Loaded:** (via Google Fonts CDN)

```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&family=Caveat:wght@400;500;600&display=swap');
```

| Font Family | CSS Variable | Usage |
|---|---|---|
| **Playfair Display** | `var(--font-heading)` | All headings (h1-h6), section titles |
| **Inter** | `var(--font-body)` | Body copy, descriptions, UI text |
| **Caveat** | `var(--font-logo)` | Navbar logo "Miraya" only |

**Typography Rules:**
- Headings: `letter-spacing: -0.02em`, `line-height: 1.1`
- Italic serif used for brand name emphasis
- Purple italic = `text-[#7c5cbf] italic`

### Spacing & Layout

| Token | Value | Usage |
|---|---|---|
| Section padding (vertical) | `py-32` | 128px top/bottom for all sections |
| Card border radius | `rounded-[24px]` | Standard card rounding |
| Card border radius (large) | `rounded-[32px]` | Larger cards |
| Subtle shadow | `shadow-[0_8px_30px_rgb(0,0,0,0.04)]` | Default card elevation |
| Hover shadow | `shadow-[0_20px_40px_rgb(0,0,0,0.06)]` | Card hover state |

### Custom CSS Variables

All design tokens are defined in `src/styles/theme.css`:

```css
:root {
  --color-cream: #F2F0EC;
  --color-purple: #7c5cbf;
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Inter', sans-serif;
  --font-logo: 'Caveat', cursive;
  --ease-spring: cubic-bezier(0.16, 1, 0.3, 1);
  /* ... and more */
}
```

---

## Animation System

All animations use **Motion (Framer Motion)** from the `motion/react` package.

### 1. Standard Scroll Entrance Pattern

Used for cards, text, and section content:

```tsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-10%" }}
  transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
>
  {/* Content */}
</motion.div>
```

**Key Properties:**
- `once: true` - Animation fires only on first scroll into view
- `margin: "-10%"` - Triggers animation 10% before element enters viewport
- `ease: [0.16, 1, 0.3, 1]` - Custom cubic-bezier spring curve

### 2. Scroll-Driven SVG Path Animation

**Component:** `AnimatedPath.tsx`

Progressively draws an SVG path as the user scrolls:

```tsx
const { scrollYProgress } = useScroll({
  target: containerRef,
  offset: ["start 80%", "end 60%"]  // When animation starts/ends
});

const pathLength = useSpring(scrollYProgress, {
  stiffness: 100,
  damping: 30,
  restDelta: 0.001
});

<motion.path style={{ pathLength }} />
```

**Offset Syntax:**
```
offset: ["start 80%", "end 60%"]
         ↑ Trigger when top of element hits 80% from viewport top
                        ↑ Complete when bottom of element hits 60% from viewport top
```

**Triple Layer Effect:**
- Shadow path 2: `translateX(-3px)`, `opacity: 0.2`
- Shadow path 1: `translateY(2px)`, `opacity: 0.4`
- Main path: Full opacity

### 3. Hero Section Animations

**Spiral Background:**
```tsx
animate={{
  rotate: 360,           // Full rotation
  scale: [1, 1.05, 1],   // Subtle breathing effect
}}
transition={{
  rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
  scale: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
}}
```

**SVG Ink-Flow Filter:**
```tsx
<feTurbulence baseFrequency="0.01" numOctaves="2">
  <animate 
    attributeName="baseFrequency"
    values="0.01;0.015;0.01"
    dur="10s"
    repeatCount="indefinite"
  />
</feTurbulence>
<feDisplacementMap scale="15" />
```

### 4. Conditional Text Reveal

**HeartbreakSection** - Text appears when path is ~82% complete:

```tsx
const textOpacity = useTransform(smoothProgress, [0.82, 1], [0, 1]);
const textY = useTransform(smoothProgress, [0.82, 1], [28, 0]);

<motion.p style={{ opacity: textOpacity, y: textY }}>
  Miraya is designed for that state.
</motion.p>
```

---

## Section Breakdown

### 1. Navbar

**File:** `Navbar.tsx`

- Fixed position (`fixed top-0 z-50`)
- Logo: "Miraya" in Caveat font, purple color
- Navigation links: How it works, Safety, FAQ
- No scroll behavior, always visible

### 2. Hero Section

**File:** `HeroSection.tsx`

**Background:** Warm cream (`#F2F0EC`)  
**Height:** Full screen with `min-h-[800px]`

**Three Layers (z-indexed):**

1. **z-0** — Animated spiral PNG with SVG ink-flow filter, infinite rotation
2. **z-10** — Silhouette figure PNG, bottom-anchored, fade-up entrance
3. **z-20** — Text content:
   - H1: "We know the replay doesn't stop."
   - Subtitle paragraph about emotional clarity
   - Two CTA buttons (purple filled + outlined)
   - Bottom-left caption with delayed fade-in

### 3. Heartbreak Section

**File:** `HeartbreakSection.tsx`

**Background:** Warm cream (`#F2F0EC`)  
**Height:** `h-[1200px]` container for animated path

**Elements:**
- Top-right heading with italic purple "Heartbreak"
- Animated black winding S-curve SVG path (desktop only)
- 4 floating white cards positioned along the path:
  - "Your thoughts loop" - `thoughts-loop.png`
  - "Your emotions spike" - `emotions-spike.png`
  - "Your future starts feeling unclear" - `future-unclear.png`
  - "Your self trust weakens" - `self-trust.png`
- Bottom caption: "Miraya is designed for that state." (appears when path is 82% complete)
- **Mobile:** Stacked card list (no path animation)

**Path Data:**
```
M 400 0 C 200 50, 100 150, 250 250 C 400 350, 900 400, 750 550 
C 600 700, 100 750, 250 850 C 400 950, 900 1000, 750 1100 
C 600 1150, 500 1150, 500 1200
```

### 4. What is Miraya?

**File:** `WhatIsMirayaSection.tsx`

**Background:** Cool white (`#F9F9FB`)  
**ID:** `#about`

**Elements:**
- Section heading with purple italic "Miraya"
- Animated purple underline (width: 0 → 64px)
- 3 feature cards (grid):
  - "Guided emotional clarity" — Sparkles icon
  - "Built for heartbreak" — HeartCrack icon
  - "Structured support" — Layers icon
- Pulsing green dot with "Join early access" text

**Card Hover Effects:**
- Lifts up (`-translate-y-1`)
- Enhanced shadow
- Icon scales (`scale-110`)

### 5. Hardest Moments

**File:** `HardestMomentsSection.tsx`

**Background:** White with purple/indigo gradient blurs  
**ID:** `#moments`

**Elements:**
- Centered heading: "For the *moments* that hit *hardest*"
- Subtitle paragraph
- 4 cards in 2-column grid:

| Title | Icon | Color |
|---|---|---|
| When you want to text them | MessageCircleHeart | Rose |
| When you keep replaying everything | History | Indigo |
| When you feel lost after it ends | MapPinOff | Amber |
| When you blame yourself for it | UserX | Purple |

**Card Hover:** Left purple gradient border stripe

### 6. How Miraya Helps

**File:** `HowItHelpsSection.tsx`

**Background:** Cool white (`#F9F9FB`)  
**ID:** `#how`

**Elements:**
- Top row: "How *Miraya* helps?" heading + "Join Early Access" button
- Animated purple wave SVG with 4 milestone dots
- Milestone labels positioned above/below dots:

| Label | Position | X, Y Coords |
|---|---|---|
| Understand | Above | (300, 200) |
| Slow down | Below | (600, 450) |
| Reframe | Above | (900, 300) |
| Rebuild | Below | (1150, 500) |

**Wave Path:**
```
M 0 400 C 150 400, 150 200, 300 200 C 450 200, 450 450, 600 450 
C 750 450, 750 300, 900 300 C 1050 300, 1050 500, 1150 500
```

**Animation Settings:**
- Scroll offset: `['start 70%', 'start -20%']`
- Spring config: `stiffness: 200, damping: 20`
- Dots animate in with spring bounce

**Mobile:** Simple numbered list (no wave)

### 7. Features Section

**File:** `FeaturesSection.tsx`

**Background:** White

**Elements:**
- Heading: "Designed with *care*" / "not noise"
- 3 feature cards with border hover effect:
  - "Evidence based" — BookOpen icon
  - "Atmospheric" — Wind icon
  - "Intentional" — Target icon
- Bottom disclaimer pill (italic grey):  
  *"Miraya supports reflection and emotional clarity. It does not replace therapy or crisis care."*

### 8. CTA Section + Footer

**File:** `CTASection.tsx`

**CTA Background:** Dark (`#0d0d0d`)  
**Footer Background:** Near-black (`#050505`)

**CTA Elements:**
- Purple glow radial background blur
- "Accepting Waitlist" badge with pulsing green dot
- H2: "Be the first one to experience *Miraya*"
- Email input + "Join Waitlist" button (flex form)
- Input has white/10 backdrop blur with purple focus border

**Footer Elements:**
- "*M*iraya." logotype in Caveat font
- Navigation links: How it works, Safety, FAQ, Contact, Privacy, Terms
- Copyright: "© 2026 Miraya. All rights reserved."

---

## Key Implementation Details

### Image Handling

All images use standard relative imports:

```tsx
import spiralImage from '../../imports/spiral-lines.png';
import figureImage from '../../imports/figure.png';
```

**Blend Modes:** Card icons use `mix-blend-multiply opacity-90` to blend with cream backgrounds.

### SVG Path Animation

**Critical CSS Properties:**
- `fill="none"` - Never fill animated paths
- `strokeLinecap="round"` - Smooth path ends
- `pathLength` - Motion controls this (0 to 1)

### Responsive Strategy

**Breakpoints:** Mobile-first, `md:` = 768px+

**Key Responsive Changes:**
- HeartbreakSection: Path hidden on mobile, replaced with stacked cards
- HowItHelpsSection: Wave visible desktop-only, simple list on mobile
- Typography scales down: `text-[40px] md:text-[56px]`
- CTA form: Column on mobile, row on `sm:+`

### The `cn()` Utility

**File:** `src/lib/utils.ts`

```tsx
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

Safely merges Tailwind classes, resolving conflicts.

### Floating Card Positioning

**HeartbreakSection cards:**

```tsx
style={{
  top: '18%',          // % of container
  left: '20%',
  transform: `translate(-50%, -50%) rotate(-3deg)`  // Center + tilt
}}
```

---

## Development Guidelines

### DO:
✅ Use the design token CSS variables (`var(--color-purple)`)  
✅ Follow the standard animation pattern for consistency  
✅ Test scroll animations at different speeds  
✅ Ensure animations have `once: true` to prevent re-triggering  
✅ Use `mix-blend-multiply` for icon PNGs on colored backgrounds  
✅ Keep mobile responsiveness in mind  

### DON'T:
❌ Modify `__figma__entrypoint__.ts` (auto-generated)  
❌ Run `vite build` manually (handled by Figma Make)  
❌ Add `fill` to animated SVG paths  
❌ Use `localhost` URLs (preview surface only)  
❌ Create new HTML files (this is a React SPA)  
❌ Hardcode colors instead of using design tokens  

### Animation Performance Tips

1. **Use `will-change` sparingly** - Only for actively animating elements
2. **Prefer `transform` over position changes** - GPU-accelerated
3. **Set `once: true`** - Prevents re-animation on scroll up
4. **Use `margin` in viewport** - Triggers animations before visible
5. **Spring config tuning:**
   - Higher `stiffness` = snappier
   - Higher `damping` = less bounce

---

## Deployment

### Build for Production

```bash
pnpm run build
```

This generates optimized static files in the `dist/` folder.

### Deploy Options

**Recommended Hosts:**
- **Vercel** - Zero-config React support
- **Netlify** - Drag-and-drop deployment
- **GitHub Pages** - Free static hosting

**Vercel Configuration** (if adding routing later):

Create `vercel.json`:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

### Environment Checklist

- [ ] Google Fonts CDN accessible (requires internet)
- [ ] All 6 image assets in `src/imports/` present
- [ ] `pnpm install` completed successfully
- [ ] No TypeScript errors
- [ ] Animations smooth in production build
- [ ] Mobile responsive on all sections
- [ ] All links and buttons functional

---

## Asset Inventory

| File | Dimensions | Usage | Required |
|---|---|---|---|
| `figure.png` | ~300x500 | Hero silhouette | ✅ Yes |
| `spiral-lines.png` | ~600x600 | Hero background | ✅ Yes |
| `thoughts-loop.png` | ~100x100 | Heartbreak card 1 | ✅ Yes |
| `emotions-spike.png` | ~100x100 | Heartbreak card 2 | ✅ Yes |
| `future-unclear.png` | ~100x100 | Heartbreak card 3 | ✅ Yes |
| `self-trust.png` | ~100x100 | Heartbreak card 4 | ✅ Yes |

**All images use `mix-blend-multiply`** - Ensure white/transparent backgrounds for proper blending.

---

## Troubleshooting

### Animations not triggering
- Check `viewport={{ once: true, margin: "-10%" }}` is set
- Verify scroll container is not preventing scroll events
- Test with slower scroll speeds

### Fonts not loading
- Verify internet connection (Google Fonts CDN)
- Check `src/styles/fonts.css` is imported in `index.css`
- Clear browser cache

### Images not appearing
- Confirm all images exist in `src/imports/`
- Check import paths are correct (relative from component)
- Verify Vite is running

### Scroll animation timing issues
- Adjust `offset` array in `useScroll`:
  - First value: when animation starts
  - Second value: when animation completes
- Tune `stiffness` and `damping` in `useSpring`

---

## Credits

**Design & Development:** Miraya Team  
**Fonts:** Google Fonts (Playfair Display, Inter, Caveat)  
**Icons:** Lucide React  
**Animation:** Motion (Framer Motion)  
**Framework:** React + Vite + Tailwind CSS v4  

---

## License

© 2026 Miraya. All rights reserved.

---

**Last Updated:** May 2026  
**Version:** 1.0.0
