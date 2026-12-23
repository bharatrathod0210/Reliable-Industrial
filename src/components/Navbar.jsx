import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Phone, Mail, Menu, X, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { COMPANY_INFO } from '../data/catalog';

const NAV_LINKS = [
  { label: 'Brands', href: '#brands' },
  { label: 'Solutions', href: '#showcase' },
  { label: 'Products', href: '#products' },
  { label: 'About', href: '#solutions' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-2xl shadow-[0_8px_32px_rgba(15,23,42,0.08)] border-b border-slate-200/70'
          : 'bg-[#060913]/75 backdrop-blur-xl border-b border-white/10'
      }`}
    >
      {/* Top Precision Scroll Line */}
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] w-full origin-left bg-gradient-to-r from-[#0B3B75] via-[#C84016] to-[#F97316]"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        <a href="#top" aria-label="Reliable Industrial Home" className="focus:outline-none">
          <BrandLogo variant={scrolled ? 'light' : 'dark'} />
        </a>

        {/* Animated Sliding Pill Desktop Nav */}
        <nav
          onMouseLeave={() => setHoveredLink(null)}
          className={`hidden md:flex items-center gap-1 rounded-full p-1 transition-colors ${
            scrolled ? 'bg-slate-100/80' : 'bg-white/[0.06] border border-white/10'
          }`}
        >
          {NAV_LINKS.map((item) => {
            const isHovered = hoveredLink === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredLink(item.href)}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  scrolled
                    ? isHovered
                      ? 'text-slate-950'
                      : 'text-slate-600'
                    : isHovered
                      ? 'text-white'
                      : 'text-slate-300'
                }`}
              >
                {isHovered && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className={`absolute inset-0 rounded-full z-0 ${
                      scrolled ? 'bg-white shadow-xs' : 'bg-white/15'
                    }`}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Direct Call Pill */}
        <div className="flex items-center gap-2.5">
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href={`tel:+${COMPANY_INFO.phoneRaw}`}
            className={`hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition shadow-sm ${
              scrolled
                ? 'bg-[#0B3B75] text-white hover:bg-[#092E5C]'
                : 'bg-white text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Phone className="h-3.5 w-3.5 text-[#C84016]" />
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex md:hidden h-10 w-10 items-center justify-center rounded-xl border transition cursor-pointer ${
              scrolled
                ? 'border-slate-200 bg-slate-50 text-slate-800'
                : 'border-white/15 bg-white/10 text-white'
            }`}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-slate-200/40 bg-white text-slate-900 shadow-2xl"
          >
            <div className="flex flex-col px-4 py-4 space-y-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold text-slate-800 hover:bg-slate-100"
                >
                  {item.label}
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:+${COMPANY_INFO.phoneRaw}`}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#0B3B75] py-3 text-sm font-semibold text-white"
                >
                  <Phone className="h-4 w-4" /> Call Now
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 py-3 text-sm font-semibold text-slate-800"
                >
                  <Mail className="h-4 w-4 text-[#C84016]" /> Email
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
