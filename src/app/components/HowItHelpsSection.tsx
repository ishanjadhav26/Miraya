import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export function HowItHelpsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: desktopProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'start -20%'],
  });

  const { scrollYProgress: mobileProgress } = useScroll({
    target: mobileContainerRef,
    offset: ['start 80%', 'end 20%'],
  });

  const desktopPathLength = useSpring(desktopProgress, { stiffness: 200, damping: 20, restDelta: 0.001 });
  const mobilePathLength = useSpring(mobileProgress, { stiffness: 200, damping: 20, restDelta: 0.001 });

  const desktopWavePath =
    'M 0 450 C 150 450, 150 200, 300 200 C 450 200, 450 500, 600 500 C 750 500, 750 300, 900 300 C 1050 300, 1050 550, 1150 550';

  const mobileWavePath =
    'M 200 0 C 200 100, 60 150, 60 300 C 60 450, 340 450, 340 600 C 340 750, 60 750, 60 900 C 60 1050, 200 1100, 200 1200';

  const desktopMilestones = [
    { label: 'Slow down', description: 'When emotions feel too loud', x: 300, y: 200, position: 'top' },
    { label: 'Understand', description: 'What you are actually feeling', x: 600, y: 500, position: 'bottom' },
    { label: 'Reframe', description: 'What your mind keeps distorting', x: 900, y: 300, position: 'top' },
    { label: 'Rebuild', description: 'A steadier relationship with yourself', x: 1150, y: 550, position: 'bottom' },
  ];

  const mobileMilestones = [
    { label: 'Slow down', description: 'When emotions feel too loud', x: 60, y: 300, position: 'right' },
    { label: 'Understand', description: 'What you are actually feeling', x: 340, y: 600, position: 'left' },
    { label: 'Reframe', description: 'What your mind keeps distorting', x: 60, y: 900, position: 'right' },
    { label: 'Rebuild', description: 'A steadier relationship with yourself', x: 200, y: 1150, position: 'top' },
  ];

  return (
    <section id="how" className="bg-[#F2F0EC] py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 md:mb-20 text-center md:text-left gap-6">
          <motion.h2
            className="text-[32px] md:text-[56px]"
            style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            How <span className="italic text-[#7c5cbf]">Miraya</span> helps?
          </motion.h2>

          <motion.button
            className="hidden md:block px-8 py-4 bg-[#7c5cbf] text-white rounded-full hover:bg-[#6b4da8] transition-colors duration-300"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Join Early Access
          </motion.button>
        </div>

        {/* Animated wave with milestones - Desktop */}
        <div ref={containerRef} className="hidden md:block relative h-[700px] mb-12">
          <svg viewBox="0 0 1200 650" className="w-full h-full" style={{ overflow: 'visible' }}>
            <motion.path
              d={desktopWavePath}
              fill="none"
              stroke="#7c5cbf"
              strokeWidth={8}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength: desktopPathLength }}
            />
            {desktopMilestones.map((milestone, index) => (
              <g key={index}>
                <motion.circle cx={milestone.x} cy={milestone.y} r={16} fill="white" stroke="#7c5cbf" strokeWidth={3}
                  initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.15, duration: 0.6, type: 'spring', stiffness: 200 }} />
                <motion.circle cx={milestone.x} cy={milestone.y} r={8} fill="#7c5cbf"
                  initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.15, duration: 0.6, type: 'spring', stiffness: 200 }} />
                <foreignObject
                  x={milestone.x - 150}
                  y={milestone.position === 'top' ? milestone.y - 160 : milestone.y + 30}
                  width={300} height={140} style={{ overflow: 'visible' }}
                >
                  <motion.div
                    className={`w-full h-full flex flex-col items-center ${milestone.position === 'top' ? 'justify-end' : 'justify-start'}`}
                    initial={{ opacity: 0, y: milestone.position === 'top' ? 10 : -10 }}
                    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="text-[20px] font-medium text-[#0d0d0d] mb-2 text-center" style={{ fontFamily: 'var(--font-heading)' }}>
                      {milestone.label}
                    </div>
                    <div className="text-[14px] text-[#666666] leading-relaxed text-center px-4" style={{ fontFamily: 'var(--font-body)' }}>
                      {milestone.description}
                    </div>
                  </motion.div>
                </foreignObject>
              </g>
            ))}
          </svg>
        </div>

        {/* Animated wave with milestones - Mobile */}
        <div ref={mobileContainerRef} className="block md:hidden relative h-[1000px] mb-12 w-full max-w-sm mx-auto">
          <svg viewBox="0 0 400 1200" preserveAspectRatio="none" className="w-full h-full" style={{ overflow: 'visible' }}>
            <motion.path
              d={mobileWavePath}
              fill="none"
              stroke="#7c5cbf"
              strokeWidth={6}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength: mobilePathLength }}
            />
            {mobileMilestones.map((milestone, index) => {
              const textWidth = 200;
              let fx = milestone.x;
              let fy = milestone.y;
              let flexClass = 'items-center justify-center';
              let textFadeY = 0;
              
              if (milestone.position === 'left') {
                fx = milestone.x - textWidth - 20;
                fy = milestone.y - 50;
                flexClass = 'items-end justify-center text-right';
                textFadeY = 10;
              } else if (milestone.position === 'right') {
                fx = milestone.x + 20;
                fy = milestone.y - 50;
                flexClass = 'items-start justify-center text-left';
                textFadeY = 10;
              } else if (milestone.position === 'top') {
                fx = milestone.x - (textWidth / 2);
                fy = milestone.y - 120;
                flexClass = 'items-center justify-end text-center';
                textFadeY = 10;
              }

              return (
                <g key={index}>
                  <motion.circle cx={milestone.x} cy={milestone.y} r={14} fill="white" stroke="#7c5cbf" strokeWidth={3}
                    initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.15, duration: 0.6, type: 'spring', stiffness: 200 }} />
                  <motion.circle cx={milestone.x} cy={milestone.y} r={6} fill="#7c5cbf"
                    initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.15, duration: 0.6, type: 'spring', stiffness: 200 }} />
                  <foreignObject x={fx} y={fy} width={textWidth} height={100} style={{ overflow: 'visible' }}>
                    <motion.div
                      className={`w-full h-full flex flex-col ${flexClass}`}
                      initial={{ opacity: 0, y: textFadeY }}
                      whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="text-[18px] font-medium text-[#0d0d0d] mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
                        {milestone.label}
                      </div>
                      <div className="text-[14px] text-[#666666] leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                        {milestone.description}
                      </div>
                    </motion.div>
                  </foreignObject>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mobile CTA */}
        <motion.div
          className="md:hidden text-center mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <button className="px-8 py-4 bg-[#7c5cbf] text-white rounded-full hover:bg-[#6b4da8] transition-colors duration-300 w-full sm:w-auto font-medium">
            Join Early Access
          </button>
        </motion.div>
      </div>
    </section>
  );
}
