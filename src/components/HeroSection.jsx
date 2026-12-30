import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  IndianRupee,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import HeroSedanVideo from './HeroSedanVideo';

export default function HeroSection() {
  const { cars } = useMarketplace();

  return (
    <section
      aria-label="Hero showcase"
      className="hero-canvas relative overflow-hidden border-b border-[#CBD5E1]/70"
    >
      {/* Subtle architectural background layers */}
      <div className="hero-studio-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="hero-glow-orb pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.28)_0%,rgba(37,99,235,0.08)_46%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-24 h-[340px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(148,163,184,0.24)_0%,transparent_70%)] blur-2xl"
        aria-hidden="true"
      />

      {/* Subtle geometric automotive arc accent */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-[-12%] hidden h-[125%] w-[62%] text-[#94A3B8]/25 lg:block"
        viewBox="0 0 800 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="480" cy="310" r="290" stroke="currentColor" strokeWidth="1" />
        <circle cx="480" cy="310" r="220" stroke="currentColor" strokeWidth="0.8" strokeDasharray="6 8" />
        <path d="M120 510 Q 430 430 780 480" stroke="url(#heroArcGrad)" strokeWidth="1.5" />
        <defs>
          <linearGradient id="heroArcGrad" x1="120" y1="510" x2="780" y2="480" gradientUnits="userSpaceOnUse">
            <stop stopColor="#60A5FA" stopOpacity="0" />
            <stop offset="0.5" stopColor="#2563EB" stopOpacity="0.4" />
            <stop offset="1" stopColor="#94A3B8" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative mx-auto max-w-[1380px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        {/* Main Two-Column Split */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-4">
          {/* Left Column: Brand Copy & CTAs */}
          <div className="animate-fade-in lg:col-span-5 lg:pr-4">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/80 bg-white/75 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-[#123B70] shadow-[0_4px_14px_rgba(18,59,112,0.06)] backdrop-blur-md">
              <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>Your Trusted Used Car Marketplace</span>
            </p>

            <h1 className="mt-5 text-balance font-display text-[2.15rem] font-bold leading-[1.08] tracking-tight text-[#172033] sm:text-5xl xl:text-[3.35rem]">
              Find Your{' '}
              <span className="bg-gradient-to-r from-[#123B70] via-[#1D4ED8] to-[#2563EB] bg-clip-text text-transparent">
                Perfect Pre-Owned Car
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#475569] sm:text-base">
              Discover quality pre-owned vehicles, compare prices, and find your next dream car at
              the right price.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/buy-cars"
                className="btn-primary h-11 px-6 text-sm whitespace-nowrap transition-transform hover:-translate-y-0.5"
              >
                <span>Explore Cars</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/brands"
                className="inline-flex h-11 items-center justify-center rounded-[10px] border border-[#CBD5E1] bg-white/80 px-6 text-sm font-semibold text-[#123B70] shadow-[0_4px_14px_rgba(18,59,112,0.06)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#60A5FA] hover:bg-white whitespace-nowrap"
              >
                Browse Brands
              </Link>
            </div>
          </div>

          {/* Right Column: Photorealistic Pearl White Sedan 3D Stage (~58% width on desktop) */}
          <div className="relative flex flex-col items-center justify-center lg:col-span-7">
            {/* Soft blue radial aura behind the vehicle */}
            <div
              className="pointer-events-none absolute inset-x-[6%] top-[10%] bottom-[12%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.16)_0%,rgba(96,165,250,0.09)_42%,transparent_72%)] blur-xl"
              aria-hidden="true"
            />

            {/* Main vehicle showcase (HTML5 WebM/MP4 video when provided, static poster fallback otherwise) */}
            <div className="relative w-full py-2 md:py-5 lg:py-4">
              <HeroSedanVideo />

              {/* Floating Glassmorphism Info Card 1: Top-Right (outside car silhouette) */}
              <div className="hero-info-card hero-info-float pointer-events-none absolute right-0 top-1 hidden items-center gap-3 px-3.5 py-2.5 md:flex xl:right-3 xl:top-2">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] text-[#2563EB]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="font-display text-xs font-semibold text-[#123B70]">Verified Cars</p>
                  <p className="text-[11px] text-[#64748B] tabular-nums">
                    {cars.length} Quality Listings
                  </p>
                </div>
              </div>

              {/* Floating Glassmorphism Info Card 2: Bottom-Left (outside platform edge) */}
              <div className="hero-info-card hero-info-float-delayed pointer-events-none absolute bottom-0 left-0 hidden items-center gap-3 px-3.5 py-2.5 md:flex xl:left-2">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] text-[#123B70]">
                  <IndianRupee className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="font-display text-xs font-semibold text-[#123B70]">Best Deals</p>
                  <p className="text-[11px] text-[#64748B]">Find Your Budget</p>
                </div>
              </div>

              {/* Floating Glassmorphism Info Card 3: Bottom-Right (outside platform edge) */}
              <div className="hero-info-card hero-info-float-slow pointer-events-none absolute bottom-0 right-0 hidden items-center gap-3 px-3.5 py-2.5 md:flex xl:right-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] text-[#2563EB]">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="font-display text-xs font-semibold text-[#123B70]">Easy Contact</p>
                  <p className="text-[11px] text-[#64748B]">Connect with Sellers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
