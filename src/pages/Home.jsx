import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  IndianRupee,
  CarFront,
  MessageCircle,
  GitCompareArrows,
  Star,
  Calculator,
  Tag,
  CalendarDays,
  ClipboardCheck,
  Rotate3d,
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import CarGrid from '../components/CarGrid';
import BrandMark from '../components/BrandMark';
import HeroSection from '../components/HeroSection';
import FeatureCard from '../components/common/FeatureCard';
import { BUDGET_RANGES } from '../utils/carFilters';

const MARKETPLACE_FEATURES = [
  {
    icon: Calculator,
    title: 'Calculate Your EMI',
    description:
      'Estimate monthly payments with interactive sliders for down payment, interest rate, and tenure.',
    cta: 'Open Calculator',
    to: '/emi-calculator',
    accent: 'navy',
  },
  {
    icon: Tag,
    title: 'Sell Your Car',
    description:
      'Post your vehicle details, upload required angle photos, and manage drafts locally in your browser.',
    cta: 'List Your Car',
    to: '/sell-car',
    accent: 'blue',
  },
  {
    icon: CalendarDays,
    title: 'Book a Test Drive',
    description:
      'Pick a car, choose your preferred date and time slot, and track your saved demo requests.',
    cta: 'Book on Any Car',
    to: '/cars/am-105#test-drive',
    accent: 'blue',
  },
  {
    icon: ClipboardCheck,
    title: 'Check Car Inspection',
    description:
      'Review a 10-category sample inspection report with status indicators and printable PDF output.',
    cta: 'View Sample Report',
    to: '/cars/am-105#inspection',
    accent: 'navy',
  },
  {
    icon: Rotate3d,
    title: 'Explore Cars in 360°',
    description:
      'Launch our interactive 360° vehicle viewer on car detail pages with photo gallery fallback.',
    cta: 'Explore Viewer',
    to: '/cars/am-105#viewer',
    accent: 'blue',
  },
];

const CATEGORIES = [
  { name: 'Hatchback', subtitle: 'Agile city commuters' },
  { name: 'Sedan', subtitle: 'Executive comfort & boot space' },
  { name: 'SUV', subtitle: 'Commanding height & touring power' },
  { name: 'MUV', subtitle: 'Spacious 7-seat family movers' },
  { name: 'Luxury Cars', subtitle: 'Refined German engineering' },
  { name: 'Electric Cars', subtitle: 'Zero-emission quiet drives' },
];

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Verified Car Information',
    description: 'Review manufacturing year, ownership count, insurance validity, and full feature lists up front.',
  },
  {
    icon: IndianRupee,
    title: 'Transparent Pricing',
    description: 'Realistic Indian rupee sample pricing organized across six clear budget tiers with zero hidden fees.',
  },
  {
    icon: CarFront,
    title: 'Wide Vehicle Selection',
    description: '36 sample listings across 12 trusted brands, from compact hatchbacks to electric SUVs and luxury sedans.',
  },
  {
    icon: MessageCircle,
    title: 'Direct Seller Communication',
    description: 'Reach sellers directly via phone call, pre-filled WhatsApp messages, or email enquiries.',
  },
  {
    icon: GitCompareArrows,
    title: 'Easy Car Comparison',
    description: 'Compare up to four vehicles side-by-side with difference highlighting saved in your browser.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Praveen Kumar',
    role: 'Bought a 2021 Honda City ZX',
    city: 'Hyderabad',
    initials: 'PK',
    rating: 5,
    quote:
      'Comparing mileage, ownership history, and cabin specs side-by-side saved me two weekends of showroom visits before I messaged the seller.',
  },
  {
    name: 'Divya Menon',
    role: 'Bought a 2023 Tata Nexon EV',
    city: 'Bengaluru',
    initials: 'DM',
    rating: 5,
    quote:
      'The budget and fuel filters made it effortless to shortlist electric SUVs within my target spend and send a pre-filled WhatsApp enquiry directly.',
  },
  {
    name: 'Rohan Deshpande',
    role: 'Shortlisted 4 SUVs to compare',
    city: 'Pune',
    initials: 'RD',
    rating: 5,
    quote:
      'Clean layout, fast filtering, and no cluttered popups. My wishlist stayed right where I left it when I returned on my laptop the next day.',
  },
];

export default function Home() {
  const { cars, brands, recentCars } = useMarketplace();

  const featuredCars = useMemo(
    () => cars.filter((car) => car.featured).slice(0, 6),
    [cars]
  );

  const brandCounts = useMemo(() => {
    const counts = {};
    cars.forEach((car) => {
      counts[car.brand] = (counts[car.brand] || 0) + 1;
    });
    return counts;
  }, [cars]);

  const categoryCounts = useMemo(() => {
    const counts = {};
    cars.forEach((car) => {
      counts[car.bodyType] = (counts[car.bodyType] || 0) + 1;
    });
    return counts;
  }, [cars]);

  return (
    <div className="pb-6">
      {/* Hero Section */}
      <HeroSection />

      {/* Everything You Need to Buy or Sell Your Car */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#123B70] sm:text-3xl">
            Everything You Need to Buy or Sell Your Car
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Five built-in tools to calculate financing, list a car, request a test drive, inspect
            conditions, and explore vehicles.
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {MARKETPLACE_FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>

      {/* Featured Cars */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#CBD5E1]/70 pb-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#123B70] sm:text-3xl">
              Featured Cars
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Highlighted sample listings with complete service details and direct enquiry options.
            </p>
          </div>
          <Link
            to="/buy-cars"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline whitespace-nowrap"
          >
            <span>View all {cars.length} cars</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8">
          <CarGrid cars={featuredCars} columns={3} />
        </div>
      </section>

      {/* Browse by Brand */}
      <section className="section-defer mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#CBD5E1]/70 pb-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#123B70] sm:text-3xl">
              Browse by Brand
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Select any manufacturer to filter available models immediately.
            </p>
          </div>
          <Link
            to="/brands"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline whitespace-nowrap"
          >
            <span>All Brands</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              to={`/buy-cars?brand=${encodeURIComponent(brand.name)}`}
              className="glass-card-hover group flex flex-col items-center p-5 text-center"
            >
              <BrandMark brand={brand} size="md" />
              <h3 className="mt-3 font-display text-sm font-semibold text-[#172033] group-hover:text-[#2563EB]">
                {brand.name}
              </h3>
              <p className="mt-0.5 text-xs text-[#64748B] tabular-nums">
                {brandCounts[brand.name] || 0} listings
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Browse by Budget & Popular Categories */}
      <section className="section-defer mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#123B70]">
              Browse by Budget
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Jump directly to vehicles matching your target budget.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3">
              {BUDGET_RANGES.map((range) => {
                const params = new URLSearchParams();
                if (range.min > 0) params.set('minPrice', String(range.min));
                if (range.max) params.set('maxPrice', String(range.max));
                const count = cars.filter(
                  (c) => c.price >= range.min && (range.max === null || c.price <= range.max)
                ).length;
                return (
                  <Link
                    key={range.id}
                    to={`/buy-cars?${params.toString()}`}
                    className="glass-card-hover p-4"
                  >
                    <p className="font-display text-sm font-semibold text-[#123B70]">
                      {range.label}
                    </p>
                    <p className="mt-1 text-xs text-[#64748B] tabular-nums">{count} cars</p>
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#123B70]">
              Popular Categories
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Filter inventory by body style and driving preference.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3">
              {CATEGORIES.map((category) => (
                <Link
                  key={category.name}
                  to={`/buy-cars?bodyType=${encodeURIComponent(category.name)}`}
                  className="glass-card-hover p-4"
                >
                  <p className="font-display text-sm font-semibold text-[#123B70]">
                    {category.name}
                  </p>
                  <p className="mt-1 text-xs text-[#64748B] tabular-nums">
                    {categoryCounts[category.name] || 0} cars · {category.subtitle}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recently Viewed (if any) */}
      {recentCars.length > 0 ? (
        <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
          <div className="border-b border-[#CBD5E1]/70 pb-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#123B70]">
              Recently Viewed Cars
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Pick up where you left off from your browser history.
            </p>
          </div>
          <div className="mt-6">
            <CarGrid cars={recentCars.slice(0, 3)} columns={3} />
          </div>
        </section>
      ) : null}

      {/* Why Choose DriveNest */}
      <section className="section-defer mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="glass-card p-6 sm:p-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#123B70] sm:text-3xl">
              Why Choose DriveNest?
            </h2>
            <p className="mt-2 text-sm text-[#475569] sm:text-base">
              Built for clear specification checks, honest direct communication, and stress-free car
              shortlisting.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col rounded-[14px] border border-[#E2E8F0] bg-white/75 p-5 transition-colors hover:border-[#60A5FA]"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] text-[#2563EB]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-sm font-semibold text-[#123B70]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="section-defer mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#123B70] sm:text-3xl">
            Customer Reviews
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Sample buyer feedback illustrating the DriveNest browsing experience.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((review) => (
            <figure
              key={review.name}
              className="glass-card flex flex-col justify-between p-6"
            >
              <div>
                <div
                  className="flex items-center gap-0.5 text-[#F59E0B]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-[#475569]">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-[#CBD5E1]/60 pt-4">
                <span
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#123B70] to-[#2563EB] font-display text-xs font-semibold text-white"
                  aria-hidden="true"
                >
                  {review.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#172033]">{review.name}</p>
                  <p className="text-xs text-[#64748B]">
                    {review.role} · {review.city}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-defer mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-gradient-to-r from-[#123B70] via-[#1D4ED8] to-[#2563EB] px-6 py-10 shadow-[0_14px_40px_rgba(18,59,112,0.22)] sm:flex-row sm:items-center sm:px-10 sm:py-12">
          <div className="max-w-xl">
            <h2 className="text-balance font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Ready to Find Your Next Car?
            </h2>
            <p className="mt-2 text-sm text-blue-100 sm:text-base">
              Filter our full sample catalog by budget, city, and fuel type or talk directly with our
              sales desk.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/buy-cars"
              className="inline-flex h-11 items-center justify-center rounded-[10px] bg-white px-6 text-sm font-semibold text-[#123B70] shadow-sm transition-colors hover:bg-[#F1F5F9] whitespace-nowrap"
            >
              Browse Cars
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-11 items-center justify-center rounded-[10px] border border-white/40 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20 whitespace-nowrap"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
