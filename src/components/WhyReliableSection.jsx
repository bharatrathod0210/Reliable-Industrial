import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  COMPANY_INFO,
  ENGINEERING_ADVANTAGES,
  INDUSTRIES_SERVED,
} from '../data/catalog';

const FAQS = [
  {
    q: 'Are all switchgear and automation products supplied with OEM warranty?',
    a: 'Yes. Reliable Industrial is an authorised channel partner for Schneider Electric, Siemens, Lauritz Knudsen (L&K / L&T), Pepperl+Fuchs (P&F), Mitsubishi Electric, Delta Electronics, and Polycab. Every product ships factory-sealed with genuine manufacturer warranty.',
  },
  {
    q: 'Do you assist with part selection and technical cross-referencing?',
    a: 'Yes. Led by Darshan Patel (B.E. Electrical), we provide technical guidance for circuit breaker coordination, VFD sizing, PLC/HMI compatibility, and sensor selection.',
  },
  {
    q: 'Do you provide GST billing and dispatch across Gujarat & India?',
    a: 'Yes, we issue compliant GST tax invoices (GSTIN: 24CNJPV8772N1ZW) and supply industrial estates across Ahmedabad, Sanand, Changodar, Vadodara, Ankleshwar, Bharuch, Vapi, Surat, Rajkot, and pan-India.',
  },
  {
    q: 'Where is the Reliable Industrial office located?',
    a: 'Our office is located at 1823/2, Mukt Jivan Chambers, Pada Pole, Gandhi Road, Ahmedabad-380001 (Monday – Saturday, 10:00 AM – 7:30 PM).',
  },
];

export default function WhyReliableSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="solutions" className="bg-slate-50 py-16 sm:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Intro + Leadership Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-14">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#C84016]">About Reliable Industrial</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-slate-900 leading-[1.1]">
              Engineering Reliability{' '}
              <span className="font-serif-accent font-normal text-4xl sm:text-5xl lg:text-[56px] text-[#0B3B75]">
                for Every Panel.
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Known across Gujarat’s industrial corridors as Reliable Industrial (often searched
              as Reliable Industries), we serve OEM machine builders, electrical panel fabricators,
              and manufacturing plants from Gandhi Road, Ahmedabad with authentic switchgear and
              automation hardware.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white p-6 sm:p-7 border border-slate-200/90 shadow-[0_6px_24px_rgba(15,23,42,0.05)]">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B3B75] font-display text-lg font-bold text-white">
                    DP
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {COMPANY_INFO.proprietor}
                    </h3>
                    <p className="text-xs font-semibold text-[#C84016]">
                      Proprietor • {COMPANY_INFO.qualification}
                    </p>
                  </div>
                </div>
                <ShieldCheck className="h-6 w-6 text-emerald-600 shrink-0" />
              </div>

              <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                “Our focus is simple: 100% genuine factory-sealed components, sound electrical
                engineering selection, and dependable availability for industrial growth.”
              </p>

              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>GSTIN: {COMPANY_INFO.gstin}</span>
                <span className="font-medium text-slate-700">Gandhi Road, Ahmedabad</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Advantage Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {ENGINEERING_ADVANTAGES.map((adv, idx) => (
            <motion.div
              key={adv.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-xs"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B3B75]/10 text-xs font-bold text-[#0B3B75]">
                0{idx + 1}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900">{adv.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{adv.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Industries & FAQs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 rounded-2xl bg-white p-6 sm:p-8 border border-slate-200/90 shadow-xs">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Industries We Serve
            </h3>
            <p className="mt-1.5 text-sm text-slate-500">
              Trusted across Gujarat GIDC corridors &amp; pan-India manufacturing.
            </p>
            <ul className="mt-5 space-y-2.5">
              {INDUSTRIES_SERVED.map((ind) => (
                <li key={ind} className="flex items-center gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C84016]" />
                  {ind}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-5">
              Frequently Asked Questions
            </h3>
            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left font-display text-base sm:text-lg font-semibold text-slate-900 hover:bg-slate-50 cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#0B3B75] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
