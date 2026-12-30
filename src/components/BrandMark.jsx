import React from 'react';

const BRAND_TONES = {
  'maruti-suzuki': 'from-[#123B70] to-[#2563EB]',
  hyundai: 'from-[#1E3A8A] to-[#2563EB]',
  tata: 'from-[#1D4ED8] to-[#3B82F6]',
  honda: 'from-[#334155] to-[#64748B]',
  toyota: 'from-[#1E293B] to-[#475569]',
  kia: 'from-[#0F2B56] to-[#1D4ED8]',
  mahindra: 'from-[#1E3A5F] to-[#475569]',
  volkswagen: 'from-[#123B70] to-[#0EA5E9]',
  skoda: 'from-[#123B70] to-[#334155]',
  bmw: 'from-[#1D4ED8] to-[#60A5FA]',
  'mercedes-benz': 'from-[#0F172A] to-[#334155]',
  audi: 'from-[#1E293B] to-[#64748B]',
};

export default function BrandMark({ brand, size = 'md' }) {
  const tone = BRAND_TONES[brand.id] || 'from-[#123B70] to-[#2563EB]';
  const sizeClass =
    size === 'sm'
      ? 'h-9 w-9 text-xs'
      : size === 'lg'
        ? 'h-14 w-14 text-base'
        : 'h-11 w-11 text-sm';

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-[12px] bg-gradient-to-br font-display font-bold tracking-tight text-white shadow-sm ${tone} ${sizeClass}`}
      aria-hidden="true"
    >
      {brand.short}
    </span>
  );
}
