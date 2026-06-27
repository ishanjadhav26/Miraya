import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

interface AnimatedPathProps {
  pathData: string;
  viewBox: string;
  strokeColor?: string;
  strokeWidth?: number;
  className?: string;
  preserveAspectRatio?: string;
}

export function AnimatedPath({
  pathData,
  viewBox,
  strokeColor = '#0d0d0d',
  strokeWidth = 2,
  className = '',
  preserveAspectRatio,
}: AnimatedPathProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className={className}>
      <svg
        viewBox={viewBox}
        preserveAspectRatio={preserveAspectRatio}
        className="w-full h-full"
        style={{ overflow: 'visible' }}
      >
        {/* Shadow path 2 - offset x */}
        <motion.path
          d={pathData}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            pathLength,
            opacity: 0.2,
            transform: 'translateX(-3px)',
          }}
        />

        {/* Shadow path 1 - offset y */}
        <motion.path
          d={pathData}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            pathLength,
            opacity: 0.4,
            transform: 'translateY(2px)',
          }}
        />

        {/* Main path */}
        <motion.path
          d={pathData}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength }}
        />
      </svg>
    </div>
  );
}
