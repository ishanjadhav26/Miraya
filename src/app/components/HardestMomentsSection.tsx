import { motion } from 'motion/react';
import wantToTextIcon from '../../imports/When_you_want_to_text_them.png';
import replayingIcon from '../../imports/When_you_keep_replaying_everything.png';
import feelLostIcon from '../../imports/When_you_feel_lost_after_it_ends.png';
import blameYourselfIcon from '../../imports/When_you_blame_yourself_for_it.png';

export function HardestMomentsSection() {
  const moments = [
    {
      icon: wantToTextIcon,
      title: 'When you want to text them',
      description: 'That urge to reach out feels unbearable. Miraya helps you pause and process what you really need.',
    },
    {
      icon: replayingIcon,
      title: 'When you keep replaying everything',
      description: 'The same conversations loop endlessly. We help you break the cycle and find new perspective.',
    },
    {
      icon: feelLostIcon,
      title: 'When you feel lost after it ends',
      description: 'Your sense of direction disappears. Miraya provides structure when everything feels uncertain.',
    },
    {
      icon: blameYourselfIcon,
      title: 'When you blame yourself for it',
      description: 'Self-criticism spirals out of control. We guide you toward self-compassion and clarity.',
    },
  ];

  return (
    <section id="moments" className="relative bg-[#F2F0EC] py-16 md:py-32 overflow-hidden">
      {/* Background decorative blurs */}
      <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-purple-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-indigo-200/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2
            className="text-[36px] md:text-[56px] mb-6"
            style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}
          >
            For the <span className="italic text-[#7c5cbf]">moments</span> that hit{' '}
            <span className="italic text-[#7c5cbf]">hardest</span>
          </h2>
          <p className="text-[18px] text-[#666666] max-w-2xl mx-auto">
            Miraya is designed for the specific emotional challenges that follow heartbreak,
            when you need support the most.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div 
          className="grid md:grid-cols-2 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
        >
          {moments.map((moment, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-[24px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-transparent hover:border-l-4 hover:border-l-[#7c5cbf] transition-all duration-300 group"
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { 
                  opacity: 1, 
                  y: 0,
                  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
                }
              }}
            >
              <img
                src={moment.icon}
                alt={moment.title}
                className="w-full h-[180px] object-contain mb-6 mix-blend-multiply opacity-90"
              />
              <h3 className="text-[24px] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                {moment.title}
              </h3>
              <p className="text-[16px] text-[#666666]">
                {moment.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
