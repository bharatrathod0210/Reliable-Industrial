import React from 'react';

export default function BrandLogo({ variant = 'light', size = 'md', className = '' }) {
  const isLight = variant === 'light';
  const sizeClasses =
    size === 'lg'
      ? 'h-14 sm:h-16'
      : 'h-10 sm:h-12';

  return (
    <div
      className={`inline-flex items-center select-none transition-all duration-300 ${
        isLight
          ? ''
          : 'rounded-xl bg-white px-3.5 py-1.5 shadow-sm'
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
