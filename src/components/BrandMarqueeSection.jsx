import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { AUTHORISED_BRANDS } from '../data/catalog';
import { scrollToSection } from '../utils/scrollToSection';

const BRAND_COLORS = {
  schneider: '#009530',
  siemens: '#009999',
  lnt: '#0B3B75',
  pf: '#059669',
  mitsubishi: '#DC2626',
  delta: '#0284C7',
  polycab: '#EF4432',
};

export default function BrandMarqueeSection({ selectedBrand, onSelectBrand }) {
  return (
    <section id="brands" className="bg-[#F8FAFC] py-16 sm:py-24 border-b border-slate-200/80 overflow-hidden">
      {/* Smooth Masked Dual-Edge Marquee */}
      <div
        className="mb-14 border-y border-slate-200/80 bg-white py-5 overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}
      >
        <div className="animate-marquee items-center gap-16">
          {[...AUTHORISED_BRANDS, ...AUTHORISED_BRANDS, ...AUTHORISED_BRANDS].map((brand, idx) => (
            <div key={`${brand.id}-${idx}`} className="flex items-center px-3">
              <img
                src={brand.logo}
                alt={brand.name}
                className="h-10 sm:h-12 w-auto max-w-[190px] object-contain opacity-95 transition hover:opacity-100"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <span className="inline-block rounded-full bg-orange-50 px-3.5 py-1 text-xs font-semibold text-[#C84016] border border-orange-200/70">
            Authorised Channel Partners
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-slate-900 leading-[1.1]">
            Seven Leading Brands.{' '}
            <span className="font-serif-accent font-normal text-4xl sm:text-5xl lg:text-[56px] text-[#0B3B75]">
              Direct Factory Supply.
            </span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Select any partner brand below to filter genuine switchgears, drives, PLCs, and
            sensors in our product showcase.
          </p>
        </motion.div>

        {/* Sculpted Minimal Luxury Brand Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {AUTHORISED_BRANDS.map((brand, index) => {
            const isActive = selectedBrand === brand.name;
            const accent = BRAND_COLORS[brand.id] || '#0B3B75';
            const isWideFeatured = index === 6;
            return (
              <motion.article
                key={brand.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-white p-6 sm:p-7 transition-shadow duration-300 ${
                  isWideFeatured ? 'sm:col-span-2 lg:col-span-3' : ''
                } ${
                  isActive
                    ? 'ring-2 ring-[#C84016] shadow-[0_20px_50px_rgba(200,64,22,0.14)]'
                    : 'border border-slate-200/80 shadow-[0_6px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_22px_48px_rgba(15,23,42,0.11)]'
                }`}
              >
                {/* Signature Top Accent Strip */}
                <div
                  className="absolute inset-x-0 top-0 h-1 transition-all duration-300 group-hover:h-1.5"
                  style={{ backgroundColor: accent }}
                />

                <div>
                  {/* Clean Proportional Logo Stage */}
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-100">
                    <div className="flex h-16 w-56 items-center justify-start">
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="max-h-14 max-w-[220px] w-auto object-contain object-left"
                        loading="lazy"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectBrand(brand.name);
                        scrollToSection('products');
                      }}
                      aria-label={`Explore ${brand.name} products`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-all duration-300 group-hover:bg-[#0B3B75] group-hover:text-white group-hover:scale-105 cursor-pointer"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold text-slate-900">{brand.name}</h3>
                    <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-medium text-slate-600">
                      {brand.country}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{brand.specialty}</p>

                  {/* Clean Concise Product Lines (4 key lines max for minimal luxury look) */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {brand.series.slice(0, 4).map((ser) => (
                      <span
                        key={ser}
                        className="rounded-lg bg-slate-50 border border-slate-200/70 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {ser}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Authorised Stockist
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectBrand(brand.name);
                      scrollToSection('products');
                    }}
                    className="font-semibold text-[#0B3B75] group-hover:text-[#C84016] transition cursor-pointer"
                  >
                    Explore Products →
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
