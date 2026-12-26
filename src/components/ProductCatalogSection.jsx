import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowUpRight, ShieldCheck, Phone, Mail } from 'lucide-react';
import { AUTHORISED_BRANDS, COMPANY_INFO, PRODUCT_CATEGORIES, PRODUCTS } from '../data/catalog';

export default function ProductCatalogSection({
  selectedCategory,
  onSelectCategory,
  selectedBrand,
  onSelectBrand,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalProduct, setActiveModalProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const catMatch = selectedCategory === 'all' || product.category === selectedCategory;
      const brandMatch =
        selectedBrand === 'all' ||
        product.brands.some((b) => b.toLowerCase().includes(selectedBrand.toLowerCase()));
      const searchMatch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.partSeries.toLowerCase().includes(q) ||
        product.summary.toLowerCase().includes(q) ||
        product.brands.some((b) => b.toLowerCase().includes(q));
      return catMatch && brandMatch && searchMatch;
    });
  }, [selectedCategory, selectedBrand, searchQuery]);

  return (
    <section id="products" className="bg-white py-16 sm:py-24 border-b border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading & Search */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8"
        >
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-orange-50 px-3.5 py-1 text-xs font-semibold text-[#C84016] border border-orange-200/70">
              Product Showcase
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-slate-900 leading-[1.1]">
              Switchgears &amp;{' '}
              <span className="font-serif-accent font-normal text-4xl sm:text-5xl lg:text-[56px] text-[#C84016]">
                Automation Portfolio.
              </span>
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Explore our authorised range of circuit breakers, motor starters, VFDs, PLCs,
              HMIs, sensors, and panel instrumentation.
            </p>
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search VFD, ACB, MCCB, PLC, P+F..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-[#0B3B75] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3B75]/15"
            />
          </div>
        </motion.div>

        {/* Animated Sliding Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-3 border-b border-slate-100">
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="categoryActivePill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#0B3B75] shadow-sm z-0"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Official Brand Logo Filter Pills */}
        <div className="mt-4 mb-10 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          <span className="text-xs font-semibold text-slate-500 whitespace-nowrap mr-1">
            Brand:
          </span>
          <button
            type="button"
            onClick={() => onSelectBrand('all')}
            className={`rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              selectedBrand === 'all'
                ? 'bg-[#C84016] text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            All Brands
          </button>
          {AUTHORISED_BRANDS.map((b) => {
            const active = selectedBrand === b.name;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => onSelectBrand(active ? 'all' : b.name)}
                title={b.name}
                className={`inline-flex h-12 items-center justify-center rounded-xl px-4 transition cursor-pointer shrink-0 ${
                  active
                    ? 'ring-2 ring-[#C84016] bg-orange-50/40 shadow-xs'
                    : 'border border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <img
                  src={b.logo}
                  alt={b.name}
                  className="h-7 w-auto max-w-[115px] object-contain"
                />
              </button>
            );
          })}

          {(selectedCategory !== 'all' || selectedBrand !== 'all' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onSelectBrand('all');
                setSearchQuery('');
              }}
              className="ml-auto text-xs font-semibold text-[#C84016] whitespace-nowrap hover:underline cursor-pointer pl-2"
            >
              Reset
            </button>
          )}
        </div>

        {/* Product Showcase Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
            <p className="font-display text-xl font-bold text-slate-800">
              No matching products for “{searchQuery || selectedBrand}”
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Reset active filters to browse all switchgear and automation categories.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onSelectBrand('all');
                setSearchQuery('');
              }}
              className="mt-5 rounded-full bg-[#0B3B75] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, idx) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.42, delay: (idx % 3) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setActiveModalProduct(product)}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.04)] transition-shadow duration-300 hover:shadow-[0_22px_48px_rgba(15,23,42,0.1)] cursor-pointer"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-b from-slate-50 to-white border-b border-slate-100 flex items-center justify-center">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-contain p-5 transition-transform duration-500 ease-out group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 border border-slate-200/80 px-3 py-1 text-[11px] font-semibold text-slate-700 shadow-2xs">
                      {product.rating}
                    </span>
                    <span className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-800 shadow-sm opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-105">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap gap-1.5 mb-2.5">
                      {product.brands.slice(0, 3).map((brand) => (
                        <span
                          key={brand}
                          className="rounded-md bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-[#0B3B75]"
                        >
                          {brand}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                      {product.name}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-[#C84016]">
                      {product.partSeries}
                    </p>

                    <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {product.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-400">OEM Specifications</span>
                  <span className="font-semibold text-[#0B3B75] group-hover:text-[#C84016] transition">
                    View Details →
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Product Specification Modal */}
      <AnimatePresence>
        {activeModalProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', damping: 26, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90svh] overflow-y-auto rounded-3xl bg-white text-slate-900 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveModalProduct(null)}
                aria-label="Close specifications"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2">
                <div className="bg-slate-50 flex items-center justify-center p-6 border-b sm:border-b-0 sm:border-r border-slate-100">
                  <img
                    src={activeModalProduct.image}
                    alt={activeModalProduct.name}
                    className="max-h-64 w-full object-contain"
                  />
                </div>
                <div className="p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-[#C84016]">
                      {activeModalProduct.rating}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold text-slate-900">
                      {activeModalProduct.name}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-[#0B3B75]">
                      {activeModalProduct.partSeries}
                    </p>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {activeModalProduct.summary}
                    </p>

                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {activeModalProduct.highlights.map((h) => (
                        <div key={h} className="flex items-center gap-2 text-xs font-medium text-slate-800">
                          <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                          {h}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2">
                    <a
                      href={`tel:+${COMPANY_INFO.phoneRaw}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0B3B75] py-2.5 text-xs font-semibold text-white hover:bg-[#092E5C]"
                    >
                      <Phone className="h-3.5 w-3.5" /> Call
                    </a>
                    <a
                      href={`${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(`Hello Reliable Industrial, I want details about ${activeModalProduct.name}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] py-2.5 text-xs font-semibold text-white hover:bg-[#20BD5A]"
                    >
                      WhatsApp
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#C84016]" /> Email
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
