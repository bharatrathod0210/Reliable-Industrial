import React from 'react';
import { MapPin, Phone, Mail, ExternalLink, Clock, FileText } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { AUTHORISED_BRANDS, COMPANY_INFO } from '../data/catalog';

export default function ContactAndFooter() {
  const mapsQuery = encodeURIComponent(
    '1823/2, Mukt Jivan Chambers, Pada Pole, Gandhi Road, Ahmedabad 380001'
  );

  return (
    <>
      {/* Clean Corporate Contact Showcase (No Forms / No Cart) */}
      <section id="contact" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#0B1120] text-white p-7 sm:p-12 lg:p-14 shadow-2xl overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <p className="text-sm font-semibold text-[#F97316]">Connect With Us</p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em]">
                  Reliable Industrial,{' '}
                  <span className="font-serif-accent font-normal text-4xl sm:text-5xl text-[#FB923C]">
                    Ahmedabad
                  </span>
                </h2>
                <p className="mt-3 text-base text-slate-300 leading-relaxed">
                  Visit our office on Gandhi Road or reach{' '}
                  <strong className="text-white">
                    {COMPANY_INFO.proprietor} ({COMPANY_INFO.qualification})
                  </strong>{' '}
                  directly by phone or email for genuine switchgear &amp; automation solutions.
                </p>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-400">
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#F97316]" />
                    {COMPANY_INFO.workingHours}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <FileText className="h-4 w-4 text-sky-400" />
                    GSTIN: {COMPANY_INFO.gstin}
                  </span>
                </div>
              </div>

              {/* Clean Direct Contact Cards */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={`tel:+${COMPANY_INFO.phoneRaw}`}
                  className="rounded-2xl border border-white/12 bg-white/[0.05] p-5 transition hover:border-[#F97316]/60 hover:bg-white/[0.08]"
                >
                  <Phone className="h-5 w-5 text-[#F97316]" />
                  <div className="mt-3 text-xs text-slate-400">Call Direct</div>
                  <div className="mt-1 font-display text-lg font-bold text-white">
                    {COMPANY_INFO.phoneDisplay}
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="rounded-2xl border border-white/12 bg-white/[0.05] p-5 transition hover:border-sky-400/60 hover:bg-white/[0.08]"
                >
                  <Mail className="h-5 w-5 text-sky-400" />
                  <div className="mt-3 text-xs text-slate-400">Email</div>
                  <div className="mt-1 font-display text-base font-bold text-white break-all">
                    {COMPANY_INFO.email}
                  </div>
                </a>

                <div className="sm:col-span-2 rounded-2xl border border-white/12 bg-white/[0.05] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-slate-400">Office Address</div>
                      <p className="mt-0.5 text-sm text-slate-200 leading-relaxed">
                        {COMPANY_INFO.addressLine1} {COMPANY_INFO.addressLine2}{' '}
                        {COMPANY_INFO.cityStatePin}
                      </p>
                    </div>
                  </div>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 shrink-0 hover:bg-slate-100 transition self-start sm:self-center"
                  >
                    Directions <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean White Corporate Footer */}
      <footer className="bg-white text-slate-600 py-10 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <BrandLogo variant="light" size="lg" />
            <p className="mt-3 text-xs text-slate-500">
              Authorised Distributor:{' '}
              {AUTHORISED_BRANDS.map((b) => b.name).join(' • ')}
            </p>
          </div>
          <div className="text-xs md:text-right space-y-1">
            <p className="text-slate-800 font-semibold">
              © {new Date().getFullYear()} {COMPANY_INFO.name} •{' '}
              <a href={COMPANY_INFO.domain} className="text-[#0B3B75] hover:underline">
                reliableindustrial.co.in
              </a>
            </p>
            <p className="text-slate-500">
              1823/2, Mukt Jivan Chambers, Pada Pole, Gandhi Road, Ahmedabad-380001 • GSTIN:{' '}
              {COMPANY_INFO.gstin}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
