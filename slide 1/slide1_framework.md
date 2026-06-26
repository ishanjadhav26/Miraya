# Slide 1: The Hero Section (Emotional Threshold) - Complete Implementation

This document contains everything needed to completely rebuild the Slide 1 (Hero Section) from scratch.

## 1. Required Assets

Ensure the following image assets are placed in the `public/assets/` directory (or wherever you manage static files):
- `figure1.png`
- `spiral-lines.png`

*(Note: These files have been copied locally to this folder for reference).*

## 2. Global CSS Requirements

Slide 1 relies on global CSS for typography tokens and its entrance animations. Add the following to your `globals.css` or equivalent global stylesheet:

```css
:root {
  --color-bg: #ffffff;
  --color-text: #0d0d0d;
  --font-display: 'Awesome Serif', Georgia, 'Times New Roman', serif;
  --font-body: 'Neue Montreal', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

/* HERO ENTRANCE ANIMATIONS */
.hero-content {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 700ms ease-out, transform 700ms ease-out;
}

.hero-buttons {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 700ms ease-out 150ms, transform 700ms ease-out 150ms;
}

.hero-content.is-visible,
.hero-buttons.is-visible {
  opacity: 1;
  transform: translateY(0);
}
```

## 3. The `AnimatedSpiral.tsx` Component

This component handles the fluid SVG background animation.

```tsx
'use client';

export default function AnimatedSpiral() {
  return (
    <div style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(calc(-50% - 40px), -50%)',
      width: '110vw',
      height: '110vh',
      zIndex: 0,
    }}>
      <svg
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        <defs>
          <filter id="inkFlow" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.009 0.009"
              numOctaves="4"
              seed="5"
              result="rawNoise"
            />
            <feOffset in="rawNoise" result="noise">
              <animate attributeName="dx" values="0; -45; -90; -45; 0; 45; 90; 45; 0" dur="10s" repeatCount="indefinite" calcMode="linear" />
              <animate attributeName="dy" values="-90; -45; 0; 45; 90; 45; 0; -45; -90" dur="10s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        <image
          href="/assets/spiral-lines.png"
          x="0"
          y="0"
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid slice"
          filter="url(#inkFlow)"
          style={{ mixBlendMode: 'multiply', opacity: 0.9 }}
        />
      </svg>
    </div>
  );
}
```

## 4. The `HeroSection.tsx` Component

This is the main component that brings the layers together.

```tsx
'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import AnimatedSpiral from './AnimatedSpiral';

export default function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Trigger entrance animation after mount
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        contentRef.current?.classList.add('is-visible');
        buttonsRef.current?.classList.add('is-visible');
      });
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section style={sectionStyle}>
      {/* ── Layer 1: Animated spiral — self-positioned absolute ── */}
      <AnimatedSpiral />

      {/* ── Layer 2: Standing figure — same bounding box as spiral ── */}
      <div style={figureWrapStyle}>
        <Image
          src="/assets/figure1.png"
          alt="A quiet figure standing inside the spiral"
          fill
          style={{ objectFit: 'contain' }}
          priority
        />
      </div>

      {/* ── Layer 3: Text content ── */}
      <div style={textLayerStyle}>
        {/* Broad, soft ambient fade behind text to keep it readable */}
        <div style={textBackdropStyle} />

        {/* Heading + subtext */}
        <div ref={contentRef} className="hero-content" style={contentStyle}>
          <h1 style={headingStyle}>
            We know the replay<br />doesn&rsquo;t stop.
          </h1>

          <p style={subtextStyle}>
            Miraya helps you slow the spiral, understand what you feel,
            and find emotional clarity after heartbreak.
          </p>
        </div>

        {/* CTA buttons */}
        <div ref={buttonsRef} className="hero-buttons" style={buttonsWrapStyle}>
          <button
            id="hero-cta-primary"
            style={primaryBtnStyle}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.04)')
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)')
            }
          >
            Join early access
          </button>

          <button
            id="hero-cta-secondary"
            style={secondaryBtnStyle}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.04)')
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)')
            }
          >
            See how it works
          </button>
        </div>
      </div>
    </section>
  );
}

/* ─── Styles ─── */

const sectionStyle: React.CSSProperties = {
  position: 'relative',
  width: '100%',
  height: '100vh',
  backgroundColor: '#F2F0EC',
  overflow: 'visible',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const figureWrapStyle: React.CSSProperties = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(calc(-50% - 40px), calc(-50% + 20px))',
  width: '110vw',
  height: '110vh',
  zIndex: 2,
  pointerEvents: 'none',
};

const textLayerStyle: React.CSSProperties = {
  position: 'relative',
  zIndex: 2,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0',
  textAlign: 'center',
  padding: '0 24px',
  transform: 'translateY(-16vh)',
};

const contentStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '24px',
};

const headingStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: '72px',
  lineHeight: 1.1,
  color: '#000000',
  maxWidth: '720px',
  fontWeight: 'normal',
  letterSpacing: '-0.02em',
};

const subtextStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontSize: '18px',
  color: '#000000',
  maxWidth: '520px',
  lineHeight: 1.6,
};

const buttonsWrapStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  marginTop: '40px',
};

const sharedBtnStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontSize: '15px',
  padding: '14px 32px',
  borderRadius: '999px',
  transition: 'transform 200ms ease',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
};

const primaryBtnStyle: React.CSSProperties = {
  ...sharedBtnStyle,
  backgroundColor: '#7c5cbf',
  color: '#ffffff',
  border: 'none',
};

const secondaryBtnStyle: React.CSSProperties = {
  ...sharedBtnStyle,
  backgroundColor: 'transparent',
  color: '#7c5cbf',
  border: '1.5px solid #7c5cbf',
};

const textBackdropStyle: React.CSSProperties = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -60%)',
  width: '900px',
  height: '500px',
  background: 'rgba(242, 240, 236, 0.3)',
  backdropFilter: 'blur(4px)',
  WebkitBackdropFilter: 'blur(4px)',
  maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
  WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
  zIndex: -1,
  pointerEvents: 'none',
};
```
