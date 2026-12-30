import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Target, Eye, Handshake, GitCompareArrows, Headphones } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import CarImage from '../components/CarImage';

const HERO_IMAGE = '/src/assets/images/hero_automotive_showroom_1798613005595.jpg';
const INTERIOR_IMAGE = '/src/assets/images/car_interior_cockpit_1798613007333.jpg';

const SERVICES = [
  {
    icon: ShieldCheck,
    title: 'Clear Vehicle Specifications',
    text: 'Every sample listing presents ownership count, insurance status, engine specs, mileage, and features in a structured layout.',
  },
  {
    icon: GitCompareArrows,
    title: 'Side-by-Side Comparison',
    text: 'Shortlist up to four cars and highlight the exact spec differences that matter most to your commute and family.',
  },
  {
    icon: Handshake,
    title: 'Direct Seller Enquiries',
    text: 'Reach sellers instantly through direct telephone calls, pre-filled WhatsApp messages, or email enquiries with no middleman clutter.',
  },
  {
    icon: Headphones,
    title: 'Guided Buying Support',
    text: 'Browse by city, budget, transmission, or fuel type to narrow down practical options before scheduling a physical test drive.',
  },
];

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'About Us' }]} />

      {/* Intro Split */}
      <section className="glass-card grid gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:items-stretch">
        <div className="flex flex-col justify-center">
          <h1 className="text-balance font-display text-3xl font-bold tracking-tight text-[#123B70] sm:text-4xl">
            About DriveNest
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#475569]">
            DriveNest is a modern pre-owned car marketplace built to make discovering, comparing,
            and enquiring about used vehicles straightforward and transparent. Instead of hiding key
            details behind cluttered banners, every listing brings real-world specs, pricing, and
            seller contact actions forward.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
            This web application runs entirely in the browser using local JSON sample data and
            LocalStorage persistence. No real transactions, vehicle ownership records, or server
            accounts are stored.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/buy-cars" className="btn-primary h-11 px-6 text-sm">
              Explore Inventory
            </Link>
            <Link to="/contact" className="btn-secondary h-11 px-6 text-sm">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="aspect-[16/10] overflow-hidden rounded-[14px] border border-[#CBD5E1]/70 bg-[#E2E8F0] lg:aspect-auto">
          <CarImage
            src={HERO_IMAGE}
            alt="DriveNest dealership showroom"
            priority
            sizes="(max-width: 1023px) 100vw, 560px"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="glass-card p-7">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] text-[#2563EB]">
            <Target className="h-5 w-5" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-[#123B70]">Our Mission</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            To simplify pre-owned car research with crisp filtering, honest side-by-side comparison,
            and direct communication tools so buyers can make confident decisions before stepping
            onto a dealership floor.
          </p>
        </div>

        <div className="glass-card p-7">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#E2E8F0] to-[#F1F5F9] text-[#123B70]">
            <Eye className="h-5 w-5" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-[#123B70]">Our Vision</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            A calmer, faster automotive marketplace experience across desktop, tablet, and mobile—
            where transparent vehicle presentation and buyer respect come first.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="mt-14">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold text-[#123B70] sm:text-3xl">
            Our Services
          </h2>
          <p className="mt-1.5 text-sm text-[#64748B]">
            Every core tool buyers use to narrow down their next vehicle.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.title} className="glass-card-hover p-6">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#EFF6FF] text-[#2563EB]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-[#123B70]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{service.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Customer Satisfaction */}
      <section className="glass-card mt-14 grid gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:items-center">
        <div className="aspect-[4/3] overflow-hidden rounded-[14px] border border-[#CBD5E1]/70 bg-[#E2E8F0]">
          <CarImage
            src={INTERIOR_IMAGE}
            alt="Modern inspected car cabin interior"
            sizes="(max-width: 1023px) 100vw, 560px"
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold text-[#123B70] sm:text-3xl">
            Focused on Customer Satisfaction
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
            Whether you are shopping for a fuel-efficient first hatchback under ₹3 Lakhs or a
            long-wheelbase executive sedan, DriveNest keeps comparisons clean, prices clear, and
            seller contact one click away.
          </p>

          <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-[#CBD5E1]/70 pt-6">
            <div>
              <dt className="text-xs text-[#64748B]">Sample Cars</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-[#123B70] tabular-nums">36</dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Brands</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-[#123B70] tabular-nums">12</dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Max Compare</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-[#123B70] tabular-nums">4</dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
}
