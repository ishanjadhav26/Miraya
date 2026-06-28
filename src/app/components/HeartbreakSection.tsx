import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { AnimatedPath } from './AnimatedPath';
import thoughtsLoopImage from '../../imports/thoughts-loop.png';
import emotionsSpikeImage from '../../imports/emotions-spike.png';
import futureUnclearImage from '../../imports/future-unclear.png';
import selfTrustImage from '../../imports/self-trust.png';

export function HeartbreakSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 60%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001,
  });

  const textOpacity = useTransform(smoothProgress, [0.82, 1], [0, 1]);
  const textY = useTransform(smoothProgress, [0.82, 1], [28, 0]);

  // Desktop Path
  const pathData =
    'M 46 -320 C 260 -160, 560 -40, 400 0 C 200 50, 100 150, 250 250 C 400 350, 900 400, 750 550 C 600 700, 100 750, 250 850 C 400 950, 900 1000, 750 1100 C 600 1150, 500 1150, 500 1200';

  // Mobile Path - Redesigned to weave smoothly around the cards and align perfectly with Hero spiral offset
  const mobilePathData =
    'M 160 -77 C 160 0, 30 80, 30 180 C 30 280, 370 380, 370 480 C 370 580, 30 680, 30 780 C 30 880, 370 980, 370 1080 C 370 1180, 200 1200, 200 1250';

  const desktopCards = [
    { text: 'Your thoughts loop', image: thoughtsLoopImage, top: '18%', left: '20%', rotate: -3, delay: 0.1 },
    { text: 'Your emotions spike', image: emotionsSpikeImage, top: '35%', left: '65%', rotate: 2, delay: 0.3 },
    { text: 'Your future starts feeling unclear', image: futureUnclearImage, top: '58%', left: '15%', rotate: -2, delay: 0.5 },
    { text: 'Your self trust weakens', image: selfTrustImage, top: '78%', left: '60%', rotate: 3, delay: 0.7 },
  ];

  const mobileCards = [
    { text: 'Your thoughts loop', image: thoughtsLoopImage, top: '15%', left: '60%', rotate: -2, delay: 0.1 },
    { text: 'Your emotions spike', image: emotionsSpikeImage, top: '40%', left: '40%', rotate: 2, delay: 0.3 },
    { text: 'Your future starts feeling unclear', image: futureUnclearImage, top: '65%', left: '60%', rotate: -2, delay: 0.5 },
    { text: 'Your self trust weakens', image: selfTrustImage, top: '90%', left: '40%', rotate: 2, delay: 0.7 },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F2F0EC] py-16 md:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <motion.h2
          className="text-[32px] md:text-[56px] text-right mb-12 md:mb-16 max-w-[280px] md:max-w-2xl ml-auto leading-[1.2]"
          style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="italic text-[#7c5cbf]">Heartbreak</span> does not just
          hurt. It distorts.
        </motion.h2>

        {/* Animated path with floating cards - Desktop */}
        <div className="hidden md:block relative h-[1200px] -mx-8">
          <AnimatedPath
            pathData={pathData}
            viewBox="0 0 1000 1200"
            strokeColor="#0d0d0d"
            strokeWidth={18}
            className="absolute inset-0"
          />

          {/* Floating cards Desktop */}
          {desktopCards.map((card, index) => (
            <motion.div
              key={index}
              className="absolute bg-white rounded-[24px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] w-[280px]"
              style={{
                top: card.top,
                left: card.left,
                transform: `translate(-50%, -50%) rotate(${card.rotate}deg)`,
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{
                delay: card.delay,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <img
                src={card.image}
                alt=""
                className="w-16 h-16 mb-4 mix-blend-multiply opacity-90"
              />
              <p className="text-[18px] text-[#0d0d0d]" style={{ fontFamily: 'var(--font-heading)' }}>
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Animated path with floating cards - Mobile */}
        <div className="block md:hidden relative h-[1000px] w-full">
          <AnimatedPath
            pathData={mobilePathData}
            viewBox="0 0 400 1200"
            preserveAspectRatio="none"
            strokeColor="#0d0d0d"
            strokeWidth={10}
            className="absolute inset-0 w-full h-full"
          />

          {/* Floating cards Mobile */}
          {mobileCards.map((card, index) => (
            <motion.div
              key={index}
              className="absolute bg-white rounded-[20px] p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] w-[85vw] max-w-[280px]"
              style={{
                top: card.top,
                left: card.left,
                transform: `translate(-50%, -50%) rotate(${card.rotate}deg)`,
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-20%' }}
              transition={{
                delay: card.delay,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <img
                src={card.image}
                alt=""
                className="w-12 h-12 mb-3 mix-blend-multiply opacity-90"
              />
              <p className="text-[16px] text-[#0d0d0d]" style={{ fontFamily: 'var(--font-heading)' }}>
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom caption - appears when line is almost complete */}
        <motion.p
          className="text-[14px] md:text-[16px] text-[#888888] italic text-center mt-12 md:mt-16"
          style={{ opacity: textOpacity, y: textY }}
        >
          Miraya is designed for that state.
        </motion.p>
      </div>
    </section>
  );
}
