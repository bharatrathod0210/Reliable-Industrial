import React from 'react';

export default function BrandLogo({ variant = 'dark', size = 'md', className = '' }) {
  const isLight = variant === 'light';
  const sizeClasses =
    size === 'lg'
      ? 'h-20 sm:h-24'
      : 'h-14 sm:h-16';

  return (
    <div
      className={`inline-flex items-center select-none transition-all duration-300 ${
        isLight
          ? ''
          : 'rounded-xl bg-white/95 px-4 py-1.5 shadow-sm ring-1 ring-white/20'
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
