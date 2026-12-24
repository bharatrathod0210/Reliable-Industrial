import React from 'react';

export default function BrandLogo({ variant = 'dark', size = 'md', className = '' }) {
  const isLight = variant === 'light';
  const sizeClasses =
    size === 'lg'
      ? 'h-16 sm:h-20'
      : 'h-12 sm:h-14';

  return (
    <div
      className={`inline-flex items-center select-none transition-all duration-300 ${
        isLight
          ? ''
          : 'rounded-xl bg-[#FAF4EC] px-3.5 py-1.5 shadow-sm ring-1 ring-white/25'
      } ${className}`}
    >
      <img
        src="/Reliable-Industrial-Logo.png"
        alt="Reliable Industrial — Industrial Electrical & Automation Solution"
        className={`${sizeClasses} w-auto object-contain`}
      />
    </div>
  );
}
