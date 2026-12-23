import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SCROLL_CHAPTERS } from '../data/catalog';

const CHAPTER_GLOWS = [
  'radial-gradient(circle at 72% 45%, rgba(29, 100, 184, 0.34), transparent 58%)',
  'radial-gradient(circle at 72% 45%, rgba(200, 64, 22, 0.30), transparent 58%)',
  'radial-gradient(circle at 72% 45%, rgba(2, 132, 199, 0.32), transparent 58%)',
  'radial-gradient(circle at 72% 45%, rgba(5, 150, 105, 0.30), transparent 58%)',
];

export default function FreezeShowcaseSection({ onSelectCategory }) {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const total = SCROLL_CHAPTERS.length;
    const nextIndex = Math.min(total - 1, Math.max(0, Math.floor(latest * total)));
    if (nextIndex !== activeIndex) {
      setActiveIndex(nextIndex);
    }
  });

  const progressScale = useTransform(smoothProgress, [0, 1], [0.06, 1]);
  const orbitalRotate = useTransform(smoothProgress, [0, 1], [0, 140]);
  const activeChapter = SCROLL_CHAPTERS[activeIndex];

  const handleSelectChapter = (idx) => {
    setActiveIndex(idx);
    if (!containerRef.current || window.innerWidth < 1024) return;
    const rect = containerRef.current.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    const targetY = docTop + (scrollable * (idx + 0.16)) / SCROLL_CHAPTERS.length;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      id="showcase"
      ref={containerRef}
      className="relative bg-[#070B14] text-white lg:h-[340vh]"
      aria-label="Interactive Solutions Showcase"
    >
      {/* Desktop Sticky Freeze Viewport + Mobile Responsive View */}
      <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center overflow-hidden py-16 lg:py-0">
        {/* Dynamic Chapter Ambient Glow */}
        <motion.div
          animate={{ background: CHAPTER_GLOWS[activeIndex] }}
          transition={{ duration: 0.8 }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header & Animated Sliding Stepper */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 lg:mb-10">
            <div>
              <p className="text-sm font-semibold text-[#F97316]">Core Engineering Domains</p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                Precision Systems Architecture
              </h2>
            </div>

            <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] p-1.5 overflow-x-auto no-scrollbar backdrop-blur-md">
              {SCROLL_CHAPTERS.map((chap, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => handleSelectChapter(idx)}
                    className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="showcaseStepPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-white shadow-md z-0"
                      />
                    )}
                    <span className="relative z-10">{chap.step}. {chap.eyebrow}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Freeze Stage Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy & Specs */}
            <div className="lg:col-span-6 relative">
              <div className="hidden lg:block mb-6 h-1 w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  style={{ scaleX: progressScale }}
                  className="h-full origin-left rounded-full bg-gradient-to-r from-[#C84016] via-[#F97316] to-sky-400"
                />
              </div>

              <div className="relative min-h-[300px] sm:min-h-[330px]">
                {SCROLL_CHAPTERS.map((chap, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <motion.div
                      key={chap.id}
                      initial={false}
                      animate={{
                        opacity: isActive ? 1 : 0,
                        y: isActive ? 0 : idx < activeIndex ? -20 : 20,
                        pointerEvents: isActive ? 'auto' : 'none',
                      }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className={isActive ? 'relative' : 'absolute inset-0'}
                      aria-hidden={!isActive}
                    >
                      <span className="inline-block rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-300">
                        {chap.step} • {chap.eyebrow}
                      </span>
                      <h3 className="mt-3 font-display text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                        {chap.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base font-medium text-slate-300">
                        {chap.subtitle}
                      </p>
                      <p className="mt-4 text-sm sm:text-base text-slate-300/90 leading-relaxed">
                        {chap.description}
                      </p>

                      <div className="mt-6 grid grid-cols-3 gap-3">
                        {chap.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="rounded-2xl border border-white/10 bg-white/[0.05] p-3.5 backdrop-blur-md"
                          >
                            <div className="text-[11px] text-slate-400">{spec.label}</div>
                            <div className="mt-1 text-xs sm:text-sm font-bold text-white">
                              {spec.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                        <div className="flex flex-wrap gap-3">
                          {chap.brands.map((b) => (
                            <span
                              key={b}
                              className="inline-flex items-center gap-1.5 text-xs text-slate-300"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#F97316]" />
                              {b}
                            </span>
                          ))}
                        </div>

                        <a
                          href="#products"
                          onClick={() =>
                            onSelectCategory(
                              chap.id === 'automation'
                                ? 'plc-hmi'
                                : chap.id === 'sensing'
                                  ? 'sensors'
                                  : chap.id
                            )
                          }
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F97316] hover:text-white transition"
                        >
                          View in Catalog <ArrowRight className="h-4 w-4" />
                        </a>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right Smooth 3D Layered Hardware Stage */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-xl">
                <motion.div
                  style={{ rotate: orbitalRotate }}
                  className="pointer-events-none absolute -inset-4 rounded-[36px] border border-dashed border-white/15"
                />
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-white shadow-[0_28px_80px_rgba(0,0,0,0.55)] border border-white/20">
                  {SCROLL_CHAPTERS.map((chap, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <motion.div
                        key={chap.id}
                        initial={false}
                        animate={{
                          opacity: isActive ? 1 : 0,
                          scale: isActive ? 1 : 1.06,
                          y: isActive ? 0 : 12,
                        }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 flex items-center justify-center bg-white p-6 sm:p-10"
                        style={{ pointerEvents: isActive ? 'auto' : 'none' }}
                      >
                        <img
                          src={chap.image}
                          alt={chap.title}
                          className="h-full w-full object-contain"
                          loading="lazy"
                          decoding="async"
                        />
                      </motion.div>
                    );
                  })}

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent px-6 py-4 flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-semibold text-white">
                      {activeChapter.eyebrow}
                    </span>
                    <span className="rounded-full bg-white/20 backdrop-blur-md px-3 py-0.5 text-xs font-semibold text-white">
                      {activeChapter.step} / 04
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
