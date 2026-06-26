import { motion } from 'motion/react';
import { useState } from 'react';

export function CTASection() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Email submitted:', email);
  };

  return (
    <section id="safety" className="relative bg-[#0d0d0d] py-16 md:py-32 overflow-hidden">
      {/* Purple glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7c5cbf]/20 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 md:px-8 text-center">
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-[14px] text-white mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span>Accepting Waitlist</span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="text-[36px] md:text-[64px] text-white mb-12"
          style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Be the first one to experience{' '}
          <span className="italic text-[#a58be3]">Miraya</span>
        </motion.h2>

        {/* Email form */}
        <motion.form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white placeholder:text-white/60 focus:outline-none focus:border-[#7c5cbf] transition-colors"
            required
          />
          <button
            type="submit"
            className="px-8 py-4 bg-[#7c5cbf] text-white rounded-full hover:bg-[#6b4da8] transition-colors duration-300 whitespace-nowrap"
          >
            Join Waitlist
          </button>
        </motion.form>
      </div>
    </section>
  );
}

export function Footer() {
  const links = [
    { label: 'How it works', href: '#how' },
    { label: 'Safety', href: '#safety' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
    { label: 'Privacy', href: '#privacy' },
    { label: 'Terms', href: '#terms' },
  ];

  return (
    <footer className="bg-[#050505] py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Logo */}
        <div
          className="text-3xl text-[#7c5cbf] mb-8"
          style={{ fontFamily: 'var(--font-logo)' }}
        >
          <span className="italic">M</span>iraya.
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-6 mb-8">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="text-[#888888] hover:text-white transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-[14px] text-[#666666]">
          © 2026 Miraya. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
