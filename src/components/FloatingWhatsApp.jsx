import React from 'react';
import { motion } from 'framer-motion';
import { COMPANY_INFO } from '../data/catalog';

export default function FloatingWhatsApp() {
  const defaultMessage = encodeURIComponent(
    `Hello ${COMPANY_INFO.name}, I would like to inquire about Industrial Switchgear, Automation & Polycab products.`
  );
  const whatsappLink = `${COMPANY_INFO.whatsappUrl}?text=${defaultMessage}`;

  return (
    <motion.a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Reliable Industrial"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.4 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-50 group inline-flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 sm:px-4 sm:py-3 text-white shadow-[0_12px_32px_rgba(37,211,102,0.42)] ring-2 ring-white/80 transition hover:bg-[#20BD5A]"
    >
      {/* Subtle attention ping */}
      <span className="pointer-events-none absolute -inset-0.5 rounded-full bg-[#25D366] opacity-30 animate-ping" />

      {/* Official WhatsApp Vector Icon */}
      <svg
        viewBox="0 0 32 32"
        className="relative h-6 w-6 shrink-0 fill-current"
        aria-hidden="true"
      >
        <path d="M16.04 2.67c-7.37 0-13.36 5.99-13.36 13.36 0 2.36.62 4.66 1.79 6.69L2.6 29.4l6.86-1.8a13.33 13.33 0 0 0 6.58 1.73h.01c7.36 0 13.35-5.99 13.35-13.36 0-3.57-1.39-6.93-3.91-9.45a13.28 13.28 0 0 0-9.45-3.85zm7.78 18.96c-.33.93-1.92 1.77-2.66 1.88-.68.1-1.54.14-2.49-.16-.58-.18-1.32-.43-2.27-.84-3.99-1.72-6.59-5.73-6.79-6-.2-.27-1.62-2.16-1.62-4.12s1.02-2.92 1.39-3.32c.36-.4.79-.5 1.06-.5.26 0 .53 0 .76.01.24.01.57-.09.89.68.33.79 1.12 2.74 1.22 2.94.1.2.17.43.03.7-.13.26-.2.43-.4.66-.2.23-.42.52-.6.7-.2.2-.4.41-.17.8.23.4 1.02 1.68 2.19 2.72 1.5 1.34 2.77 1.75 3.17 1.95.4.2.63.17.86-.1.23-.26 1-1.16 1.27-1.56.26-.4.53-.33.89-.2.36.13 2.31 1.09 2.71 1.29.4.2.66.3.76.46.1.17.1.96-.23 1.89z" />
      </svg>

      <span className="relative hidden sm:inline text-sm font-semibold tracking-tight pr-0.5">
        WhatsApp
      </span>
    </motion.a>
  );
}
