import React, { useEffect, useRef } from 'react';
import AnimatedSpiral from './AnimatedSpiral';

export function HeroSection() {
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
        <img
          src="/assets/figure1.png"
          alt="A quiet figure standing inside the spiral"
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>

      {/* ── Layer 3: Text content ── */}
      <div style={textLayerStyle}>
        {/* Broad, soft ambient fade behind text to keep it readable */}
        <div className="w-[150vw] h-[60vh] md:w-[900px] md:h-[500px]" style={textBackdropStyle} />

        {/* Heading + subtext */}
        <div ref={contentRef} className="hero-content flex flex-col items-center gap-6">
          <h1 
            className="text-[#000000] font-normal tracking-[-0.02em] text-[40px] leading-[1.1] md:text-[72px] max-w-[90vw] md:max-w-[720px]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            We know the replay<br />doesn&rsquo;t stop.
          </h1>

          <p 
            className="text-[#000000] text-[16px] md:text-[18px] leading-[1.6] max-w-[90vw] md:max-w-[520px]"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Miraya helps you slow the spiral, understand what you feel,
            and find emotional clarity after heartbreak.
          </p>
        </div>

        {/* CTA buttons */}
        <div ref={buttonsRef} className="hero-buttons flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-10">
          <button
            id="hero-cta-primary"
            className="bg-[#7c5cbf] text-white border-none text-[15px] px-8 py-[14px] rounded-full whitespace-nowrap transition-transform duration-200 cursor-pointer w-full sm:w-auto"
            style={{ fontFamily: 'var(--font-body)' }}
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
            className="bg-transparent text-[#7c5cbf] border-[1.5px] border-[#7c5cbf] text-[15px] px-8 py-[14px] rounded-full whitespace-nowrap transition-transform duration-200 cursor-pointer w-full sm:w-auto"
            style={{ fontFamily: 'var(--font-body)' }}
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
  overflow: 'hidden',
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
  transform: 'translateY(-6vh)',
};

const textBackdropStyle: React.CSSProperties = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -60%)',
  background: 'rgba(242, 240, 236, 0.3)',
  backdropFilter: 'blur(4px)',
  WebkitBackdropFilter: 'blur(4px)',
  maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
  WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
  zIndex: -1,
  pointerEvents: 'none',
};
