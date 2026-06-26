import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Show when cursor is near the top 100px
      if (e.clientY < 100) {
        setIsVisible(true);
      } 
      // Hide when cursor moves away, ONLY if we are not at the very top of the page
      else if (window.scrollY > 50) {
        setIsVisible(false);
      }
    };

    const handleScroll = () => {
      // Always show at the very top of the page
      if (window.scrollY <= 50) {
        setIsVisible(true);
      } else {
        // If we scroll, hide it (until mouse moves to top)
        setIsVisible(false);
        setIsMobileMenuOpen(false); // Close mobile menu on scroll
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { name: 'The Impact', href: '#moments' },
    { name: 'About Miraya', href: '#about' },
    { name: 'How It Helps', href: '#how' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ 
        y: isVisible ? 0 : -100,
        opacity: isVisible ? 1 : 0 
      }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 md:top-6 left-0 right-0 z-50 flex flex-col items-center px-4 pointer-events-none"
    >
      <div className="pointer-events-auto flex items-center justify-between w-full max-w-5xl px-4 py-2.5 md:px-6 md:py-3.5 bg-white/70 backdrop-blur-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.06)] rounded-full">
        <div className="flex items-center gap-3">
          {/* Hamburger (Mobile only) */}
          <button 
            className="md:hidden text-[#1a1a1a] p-1 rounded-full hover:bg-black/5 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          {/* Logo */}
          <div style={{ fontFamily: 'var(--font-logo)' }} className="text-2xl md:text-3xl text-[#7c5cbf] mt-1 cursor-pointer hover:opacity-80 transition-opacity">
            Miraya
          </div>
        </div>

        {/* Links (Desktop) */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative px-5 py-2 text-[15px] font-medium text-[#666666] hover:text-[#0d0d0d] transition-colors duration-300 group"
            >
              {link.name}
              {/* Animated underline */}
              <span className="absolute bottom-1.5 left-1/2 w-0 h-[2px] bg-[#7c5cbf] -translate-x-1/2 group-hover:w-[60%] transition-all duration-300 rounded-full opacity-0 group-hover:opacity-100" />
            </a>
          ))}
        </div>

        {/* CTA */}
        <button className="px-4 py-2 md:px-7 md:py-2.5 bg-[#1a1a1a] text-white text-[12px] md:text-[14px] font-medium rounded-full hover:bg-[#7c5cbf] hover:shadow-[0_8px_20px_rgba(124,92,191,0.3)] hover:-translate-y-0.5 transition-all duration-300">
          Join Early Access
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden mt-2 w-[calc(100%-2rem)] max-w-sm bg-white/90 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.12)] rounded-3xl p-4 flex flex-col gap-2"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 text-[16px] font-medium text-[#666666] hover:text-[#0d0d0d] hover:bg-black/5 rounded-2xl transition-colors"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
