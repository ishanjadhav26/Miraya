import { motion } from 'motion/react';
import { BookOpen, Wind, Target } from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: BookOpen,
      title: 'Evidence based',
      description: 'Grounded in psychology research on emotion regulation and post-relationship recovery.',
    },
    {
      icon: Wind,
      title: 'Atmospheric',
      description: 'A calm, intentional space designed to help you slow down and reflect.',
    },
    {
      icon: Target,
      title: 'Intentional',
      description: 'Every feature serves your emotional clarity. No distractions, no noise.',
    },
  ];

  return (
    <section className="bg-white py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2
            className="text-[36px] md:text-[56px] mb-4"
            style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}
          >
            Designed with <span className="italic text-[#7c5cbf]">care</span>
          </h2>
          <p className="text-[20px] md:text-[24px] text-[#666666]" style={{ fontFamily: 'var(--font-heading)' }}>
            not noise
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-[24px] p-8 border border-[#e5e5e5] hover:border-[#7c5cbf] transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{
                delay: 0.1 * index,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <feature.icon className="w-12 h-12 text-[#7c5cbf] mb-6" />
              <h3 className="text-[24px] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                {feature.title}
              </h3>
              <p className="text-[16px] text-[#666666]">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-[#F9F9FB] rounded-full text-[14px] text-[#888888] italic">
            Miraya supports reflection and emotional clarity. It does not replace therapy or crisis care.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
