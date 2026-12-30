import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function FeatureCard({ icon: Icon, title, description, cta, to, accent = 'blue' }) {
  const iconBg =
    accent === 'navy'
      ? 'from-[#123B70] to-[#2563EB] text-white'
      : 'from-[#EFF6FF] to-[#DBEAFE] text-[#2563EB]';

  return (
    <Link
      to={to}
      className="glass-card-hover group flex h-full flex-col p-6"
    >
      <div
        className={`inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-gradient-to-br ${iconBg} shadow-sm transition-transform duration-200 group-hover:scale-105`}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-4 font-display text-base font-bold text-[#123B70] group-hover:text-[#2563EB] transition-colors">
        {title}
      </h3>
      <p className="mt-2 flex-1 text-xs leading-relaxed text-[#64748B] sm:text-sm">
        {description}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
        <span>{cta}</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
