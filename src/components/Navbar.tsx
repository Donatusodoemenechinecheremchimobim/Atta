import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { SCHOOL_INFO } from '../data/schoolData';
import { MagneticLink } from './InteractivePrimitives';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Heritage', href: '#heritage' },
  { label: 'Subjects', href: '#subjects' },
  { label: 'Admissions', href: '#admissions' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAF8]/98 border-b border-[#E2E4DF]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#top"
          onClick={handleNavClick}
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#171C19] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14452F]"
        >
          {SCHOOL_INFO.shortName}
        </a>

        {/* Zone 2: 5 clean single-line text nav links (tablet/laptop/desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#525B55]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 whitespace-nowrap shrink-0 hover:text-[#14452F] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14452F]"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#14452F] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA (desktop/laptop) + menu button (mobile) */}
        <div className="flex items-center shrink-0">
          <MagneticLink
            href="#admissions"
            className="hidden md:inline-flex items-center justify-center px-4 lg:px-5 py-2.5 text-sm font-medium text-white bg-[#14452F] hover:bg-[#0E3423] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14452F]"
          >
            Apply Now
          </MagneticLink>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#171C19] hover:bg-[#F2F2EE] rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#14452F]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Live scroll reading-progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full bg-[#14452F] origin-left"
      />

      {/* Animated mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#FAFAF8] border-b border-[#E2E4DF] px-4 py-3 shadow-sm"
          >
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="py-3.5 px-2 text-base font-medium text-[#171C19] hover:text-[#14452F] border-b border-[#E2E4DF]/70 last:border-b-0 transition-colors duration-150"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 pb-1">
                <a
                  href="#admissions"
                  onClick={handleNavClick}
                  className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-white bg-[#14452F] hover:bg-[#0E3423] rounded-md transition-colors duration-150 whitespace-nowrap"
                >
                  Apply for Admission
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
