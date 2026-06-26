import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import guidedClarityIcon from '../../imports/Guided_emotional_clarity.png';
import builtForHeartbreakIcon from '../../imports/Built_for_heartbreak.png';
import structuredSupportIcon from '../../imports/Structured_support.png';

export function WhatIsMirayaSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const cards = [
    {
      icon: guidedClarityIcon,
      title: 'Guided emotional clarity',
      description: 'Structured exercises to help you process and understand what you\'re feeling.',
    },
    {
      icon: builtForHeartbreakIcon,
      title: 'Built for heartbreak',
      description: 'Designed specifically for the unique challenges of post-relationship healing.',
    },
    {
      icon: structuredSupportIcon,
      title: 'Structured support',
      description: 'A clear path forward when everything feels uncertain and overwhelming.',
    },
  ];

  // Card 1 (Top) slides out left
  const card1X = useTransform(scrollYProgress, [0, 0.33], ['0vw', '-150vw']);
  const card1Rotate = useTransform(scrollYProgress, [0, 0.33], [0, -15]);

  // Card 2 (Middle) scales up, then slides out right
  const card2X = useTransform(scrollYProgress, [0.33, 0.66], ['0vw', '150vw']);
  const card2Rotate = useTransform(scrollYProgress, [0.33, 0.66], [0, 15]);
  const card2Scale = useTransform(scrollYProgress, [0, 0.33], [0.95, 1]);
  const card2Y = useTransform(scrollYProgress, [0, 0.33], [20, 0]);

  // Card 3 (Bottom) scales up in two steps
  const card3Scale = useTransform(scrollYProgress, [0, 0.33, 0.66], [0.9, 0.95, 1]);
  const card3Y = useTransform(scrollYProgress, [0, 0.33, 0.66], [40, 20, 0]);

  return (
    <section id="about" className="bg-[#F2F0EC] py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section heading */}
        <div className="mb-16">
          <motion.h2
            className="text-[36px] md:text-[56px] mb-4"
            style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            What is <span className="italic text-[#7c5cbf]">Miraya</span>?
          </motion.h2>

          <motion.div
            className="h-1 bg-[#7c5cbf] rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        {/* Responsive Stacked Scroll Animation */}
        <div>
          <div ref={containerRef} className="h-[300vh] w-full relative -mt-32 pt-32">
            <div className="sticky top-0 h-[80vh] md:h-screen flex items-center justify-center overflow-hidden">
              <div className="relative w-full max-w-md aspect-[3/4] md:aspect-[3/4]">
                {/* Card 3 (Bottom) */}
                <motion.div
                  className="absolute inset-0 bg-white rounded-[32px] p-6 md:p-10 shadow-[0_8px_40px_rgb(0,0,0,0.08)] flex flex-col items-center justify-center text-center"
                  style={{
                    scale: card3Scale,
                    y: card3Y,
                    zIndex: 10,
                  }}
                >
                  <img src={cards[2].icon} alt="" className="w-full h-[160px] md:h-[220px] object-contain mb-6 md:mb-8 mix-blend-multiply opacity-90" />
                  <h3 className="text-[24px] md:text-[28px] mb-2 md:mb-4" style={{ fontFamily: 'var(--font-heading)' }}>{cards[2].title}</h3>
                  <p className="text-[16px] md:text-[18px] text-[#666666] leading-relaxed">{cards[2].description}</p>
                </motion.div>

                {/* Card 2 (Middle) */}
                <motion.div
                  className="absolute inset-0 bg-white rounded-[32px] p-6 md:p-10 shadow-[0_8px_40px_rgb(0,0,0,0.08)] flex flex-col items-center justify-center text-center"
                  style={{
                    x: card2X,
                    rotate: card2Rotate,
                    scale: card2Scale,
                    y: card2Y,
                    zIndex: 20,
                  }}
                >
                  <img src={cards[1].icon} alt="" className="w-full h-[160px] md:h-[220px] object-contain mb-6 md:mb-8 mix-blend-multiply opacity-90" />
                  <h3 className="text-[24px] md:text-[28px] mb-2 md:mb-4" style={{ fontFamily: 'var(--font-heading)' }}>{cards[1].title}</h3>
                  <p className="text-[16px] md:text-[18px] text-[#666666] leading-relaxed">{cards[1].description}</p>
                </motion.div>

                {/* Card 1 (Top) */}
                <motion.div
                  className="absolute inset-0 bg-white rounded-[32px] p-6 md:p-10 shadow-[0_8px_40px_rgb(0,0,0,0.08)] flex flex-col items-center justify-center text-center"
                  style={{
                    x: card1X,
                    rotate: card1Rotate,
                    zIndex: 30,
                    transformOrigin: 'bottom center',
                  }}
                >
                  <img src={cards[0].icon} alt="" className="w-full h-[160px] md:h-[220px] object-contain mb-6 md:mb-8 mix-blend-multiply opacity-90" />
                  <h3 className="text-[24px] md:text-[28px] mb-2 md:mb-4" style={{ fontFamily: 'var(--font-heading)' }}>{cards[0].title}</h3>
                  <p className="text-[16px] md:text-[18px] text-[#666666] leading-relaxed">{cards[0].description}</p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Early access callout */}
        <motion.div
          className="flex items-center gap-3 text-[16px] text-[#666666] justify-center mt-12 md:mt-0"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
          <span>Join early access to shape what Miraya becomes</span>
        </motion.div>
      </div>
    </section>
  );
}
