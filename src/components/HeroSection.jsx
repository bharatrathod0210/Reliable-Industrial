import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MapPin, ShieldCheck, Layers, Cpu, Zap, Gauge } from 'lucide-react';
import { AUTHORISED_BRANDS, COMPANY_INFO } from '../data/catalog';
import { scrollToSection } from '../utils/scrollToSection';

const HERO_PILLARS = [
  { icon: Zap, label: 'LV Switchgear & ACBs' },
  { icon: Gauge, label: 'AC Drives & Servos' },
  { icon: Cpu, label: 'PLCs, HMIs & Sensors' },
];

export default function HeroSection({ onSelectBrand }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#060913] text-white pt-20 overflow-hidden"
    >
      {/* Dynamic Studio Background + Atmospheric Aura */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="/images/hero-panel.jpg"
          alt="Industrial Electrical Switchgear and Automation Control Cabinet"
          className="h-full w-full object-cover object-center lg:object-right opacity-75"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060913] via-[#060913]/88 to-[#060913]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-transparent to-[#060913]/65" />
      </motion.div>

      {/* Subtle Ambient Light Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-[#0B3B75]/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 bottom-1/4 h-80 w-80 rounded-full bg-[#C84016]/15 blur-[110px]"
      />

      {/* Main Content */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto w-full max-w-7xl flex-1 flex items-center px-4 pt-10 pb-10 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.07] px-4 py-1.5 backdrop-blur-md"
          >
            <ShieldCheck className="h-4 w-4 text-[#F97316]" />
            <span className="text-xs sm:text-sm font-medium text-slate-200">
              Authorised Dealer &amp; Distributor • Ahmedabad
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-[-0.025em] text-white leading-[1.06]"
          >
            Precision{' '}
            <span className="font-serif-accent font-normal text-5xl sm:text-6xl lg:text-[68px] bg-gradient-to-r from-[#FB923C] via-[#F97316] to-amber-200 bg-clip-text text-transparent pr-1">
              Industrial Switchgear
            </span>{' '}
            &amp; Plant Automation.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl"
          >
            Authorised supply across{' '}
            <span className="text-white font-semibold">
              Schneider Electric, Siemens, L&amp;T, Pepperl+Fuchs, Mitsubishi Electric, Delta &amp; Polycab
            </span>
            . Technical engineering support by{' '}
            <span className="text-sky-200 font-medium">
              {COMPANY_INFO.proprietor} ({COMPANY_INFO.qualification})
            </span>
            .
          </motion.p>

          {/* Compact Domain Chips */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
            className="mt-6 flex flex-wrap gap-2.5"
          >
            {HERO_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-slate-200 backdrop-blur-md"
                >
                  <Icon className="h-3.5 w-3.5 text-[#F97316]" />
                  {item.label}
                </span>
              );
            })}
          </motion.div>

          {/* Showcase Navigation CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection('products')}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C84016] to-[#EA580C] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_rgba(200,64,22,0.42)] transition cursor-pointer"
            >
              Explore Product Catalog
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection('showcase')}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition hover:bg-white/15 cursor-pointer"
            >
              <Layers className="h-4 w-4 text-sky-300" />
              Interactive Showcase
            </motion.button>
          </motion.div>

          {/* Office Address Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.36 }}
            className="mt-10 pt-5 border-t border-white/12 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#F97316] shrink-0" />
              1823/2, Mukt Jivan Chambers, Pada Pole, Gandhi Road, Ahmedabad-380001
            </span>
            <span className="text-slate-400">GSTIN: {COMPANY_INFO.gstin}</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Official Partner Logos Dock */}
      <div className="relative z-10 border-t border-white/10 bg-white/[0.97] backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 items-center">
            {AUTHORISED_BRANDS.map((brand) => (
              <motion.button
                key={brand.id}
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                onClick={() => {
                  onSelectBrand(brand.name);
                  scrollToSection('products');
                }}
                title={`View ${brand.name} products`}
                className="flex h-20 items-center justify-center rounded-xl border border-slate-200/80 bg-white px-4 py-2.5 shadow-2xs transition hover:border-[#0B3B75]/40 hover:shadow-md cursor-pointer"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="h-10 sm:h-12 w-auto max-w-[175px] object-contain"
                />
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
