import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { SCROLL_CHAPTERS } from '../data/catalog';
import { scrollToSection } from '../utils/scrollToSection';

const CHAPTER_GLOWS = [
  'radial-gradient(circle at 68% 42%, rgba(29, 100, 184, 0.36), transparent 60%)',
  'radial-gradient(circle at 68% 42%, rgba(200, 64, 22, 0.32), transparent 60%)',
  'radial-gradient(circle at 68% 42%, rgba(2, 132, 199, 0.34), transparent 60%)',
  'radial-gradient(circle at 68% 42%, rgba(5, 150, 105, 0.32), transparent 60%)',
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
  const orbitalRotate = useTransform(smoothProgress, [0, 1], [0, 150]);
  const activeChapter = SCROLL_CHAPTERS[activeIndex];

  const handleSelectChapter = (idx) => {
    const clamped = Math.max(0, Math.min(SCROLL_CHAPTERS.length - 1, idx));
    setActiveIndex(clamped);
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      const targetY = docTop + (scrollable * (clamped + 0.14)) / SCROLL_CHAPTERS.length;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="showcase"
      ref={containerRef}
      className="relative bg-[#070B14] text-white h-[280vh] sm:h-[300vh] lg:h-[340vh]"
      aria-label="Interactive Solutions Showcase"
    >
      {/* True Sticky Freeze Viewport on BOTH Mobile & Desktop */}
      <div className="sticky top-0 h-[100svh] flex flex-col justify-center overflow-hidden pt-16 pb-4 sm:pt-20 sm:pb-6 lg:py-0">
        {/* Dynamic Chapter Ambient Glow */}
        <motion.div
          animate={{ background: CHAPTER_GLOWS[activeIndex] }}
          transition={{ duration: 0.75 }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          {/* Header & Animated Sliding Stepper */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6 lg:mb-10">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#F97316]">
                  Core Engineering Domains
                </p>
                <h2 className="mt-0.5 font-display text-xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.02em] text-white">
                  Precision Systems{' '}
                  <span className="font-serif-accent font-normal text-2xl sm:text-4xl lg:text-[44px] text-[#FB923C]">
                    Architecture
                  </span>
                </h2>
              </div>

              {/* Mobile Quick Prev/Next Stepper */}
              <div className="flex lg:hidden items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleSelectChapter(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous Domain"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white disabled:opacity-35 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="font-mono text-xs font-semibold text-slate-300 px-1">
                  {activeChapter.step}/04
                </span>
                <button
                  type="button"
                  onClick={() => handleSelectChapter(activeIndex + 1)}
                  disabled={activeIndex === SCROLL_CHAPTERS.length - 1}
                  aria-label="Next Domain"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white disabled:opacity-35 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Horizontally Scrollable Sliding Pill Tabs */}
            <div className="flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.06] p-1 overflow-x-auto no-scrollbar backdrop-blur-md">
              {SCROLL_CHAPTERS.map((chap, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => handleSelectChapter(idx)}
                    className={`relative rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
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
                    <span className="relative z-10">
                      {chap.step}. {chap.eyebrow}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scroll-Linked Progress Bar (Visible on ALL devices) */}
          <div className="mb-4 sm:mb-6 h-1 w-full rounded-full bg-white/10 overflow-hidden">
            <motion.div
              style={{ scaleX: progressScale }}
              className="h-full origin-left rounded-full bg-gradient-to-r from-[#C84016] via-[#F97316] to-sky-400"
            />
          </div>

          {/* Main Split Stage: Image first on Mobile, Right on Desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center">
            {/* Hardware Stage */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="relative mx-auto max-w-xl">
                <motion.div
                  style={{ rotate: orbitalRotate }}
                  className="hidden sm:block pointer-events-none absolute -inset-4 rounded-[36px] border border-dashed border-white/15"
                />
                <div className="relative h-44 sm:h-64 lg:h-auto lg:aspect-[4/3] w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-white shadow-[0_20px_60px_rgba(0,0,0,0.5)] border border-white/20">
                  {SCROLL_CHAPTERS.map((chap, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <motion.div
                        key={chap.id}
                        initial={false}
                        animate={{
                          opacity: isActive ? 1 : 0,
                          scale: isActive ? 1 : 1.07,
                          y: isActive ? 0 : 10,
                        }}
                        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 flex items-center justify-center bg-white p-4 sm:p-8"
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

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent px-4 sm:px-6 py-2.5 sm:py-4 flex items-center justify-between">
                    <span className="text-[11px] sm:text-sm font-semibold text-white">
                      {activeChapter.eyebrow}
                    </span>
                    <span className="rounded-full bg-white/20 backdrop-blur-md px-2.5 py-0.5 text-[10px] sm:text-xs font-semibold text-white">
                      {activeChapter.step} / 04
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Copy & Technical Stats */}
            <div className="order-2 lg:order-1 lg:col-span-6 relative">
              <div className="relative min-h-[230px] sm:min-h-[280px] lg:min-h-[320px]">
                {SCROLL_CHAPTERS.map((chap, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <motion.div
                      key={chap.id}
                      initial={false}
                      animate={{
                        opacity: isActive ? 1 : 0,
                        y: isActive ? 0 : idx < activeIndex ? -16 : 16,
                        pointerEvents: isActive ? 'auto' : 'none',
                      }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className={isActive ? 'relative' : 'absolute inset-0'}
                      aria-hidden={!isActive}
                    >
                      <h3 className="font-display text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-snug">
                        {chap.title}
                      </h3>
                      <p className="mt-1 sm:mt-2 text-xs sm:text-base font-medium text-sky-300">
                        {chap.subtitle}
                      </p>
                      <p className="mt-2 sm:mt-4 text-xs sm:text-base text-slate-300/90 leading-relaxed line-clamp-3 sm:line-clamp-none">
                        {chap.description}
                      </p>

                      {/* Clean 3-Stat Row */}
                      <div className="mt-3.5 sm:mt-6 grid grid-cols-3 gap-2 sm:gap-3">
                        {chap.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="rounded-xl sm:rounded-2xl border border-white/10 bg-white/[0.06] p-2.5 sm:p-3.5 backdrop-blur-md"
                          >
                            <div className="text-[10px] sm:text-[11px] text-slate-400 truncate">
                              {spec.label}
                            </div>
                            <div className="mt-0.5 sm:mt-1 text-[11px] sm:text-sm font-bold text-white truncate">
                              {spec.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 sm:mt-6 flex flex-wrap items-center justify-between gap-3 pt-3 sm:pt-4 border-t border-white/10">
                        <div className="hidden sm:flex flex-wrap gap-3">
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

                        <button
                          type="button"
                          onClick={() => {
                            onSelectCategory(
                              chap.id === 'automation'
                                ? 'plc-hmi'
                                : chap.id === 'sensing'
                                  ? 'sensors'
                                  : chap.id
                            );
                            scrollToSection('products');
                          }}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F97316] hover:text-white transition cursor-pointer"
                        >
                          View in Catalog <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
