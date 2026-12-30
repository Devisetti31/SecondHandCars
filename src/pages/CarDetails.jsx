import React, { useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  GitCompareArrows,
  Check,
  Phone,
  MessageCircle,
  ShieldCheck,
  ShoppingCart,
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import Breadcrumb from '../components/Breadcrumb';
import CarGallery from '../components/CarGallery';
import ContactSeller from '../components/ContactSeller';
import WishlistButton from '../components/WishlistButton';
import CarGrid from '../components/CarGrid';
import { formatPrice, formatKilometers, formatOwnerLabel } from '../utils/formatPrice';
import { getSimilarCars } from '../utils/carFilters';
import { buildTelUrl, buildWhatsAppUrl } from '../utils/whatsappMessage';

export default function CarDetails() {
  const { id } = useParams();
  const {
    cars,
    carsById,
    isInCompare,
    handleToggleCompare,
    isInCart,
    handleToggleCart,
    openCart,
    recordView,
  } = useMarketplace();

  const car = carsById[id];

  useEffect(() => {
    if (car?.id) {
      recordView(car.id);
    }
  }, [car?.id, recordView]);

  const similarCars = useMemo(() => getSimilarCars(car, cars, 3), [car, cars]);

  if (!car) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <div className="glass-card p-10">
          <h1 className="font-display text-3xl font-bold text-[#123B70]">Car Listing Not Found</h1>
          <p className="mt-3 text-sm text-[#64748B]">
            This listing may have been removed or the link may be incorrect.
          </p>
          <Link to="/buy-cars" className="btn-primary mt-6 h-11 px-6 text-sm">
            Browse All Cars
          </Link>
        </div>
      </div>
    );
  }

  const comparing = isInCompare(car.id);
  const inCart = isInCart(car.id);
  const fullTitle = `${car.year} ${car.brand} ${car.model} ${car.variant}`;

  const specs = [
    { label: 'Brand', value: car.brand },
    { label: 'Model', value: car.model },
    { label: 'Variant', value: car.variant },
    { label: 'Manufacturing Year', value: car.year },
    { label: 'Registration Year', value: car.registrationYear || car.year },
    { label: 'Kilometers Driven', value: formatKilometers(car.kilometers) },
    { label: 'Fuel Type', value: car.fuelType },
    { label: 'Transmission', value: car.transmission },
    { label: 'Engine / Battery', value: car.engineCapacity },
    { label: 'Mileage / Range', value: car.mileage },
    { label: 'Seating Capacity', value: `${car.seatingCapacity} Seats` },
    { label: 'Owners', value: formatOwnerLabel(car.ownerCount) },
    { label: 'Registration', value: car.registrationDetails },
    { label: 'Insurance', value: car.insuranceValidity },
    { label: 'Body Type', value: car.bodyType },
    { label: 'Vehicle Condition', value: car.condition },
  ];

  const ActionModule = () => (
    <div className="mt-4 space-y-2">
      <button
        type="button"
        onClick={() => {
          handleToggleCart(car);
          if (!inCart) openCart();
        }}
        aria-pressed={inCart}
        className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] px-4 text-sm font-semibold transition-colors cursor-pointer ${
          inCart
            ? 'bg-[#16A34A] text-white shadow-sm hover:bg-[#15803D]'
            : 'btn-primary'
        }`}
      >
        {inCart ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
        <span>{inCart ? 'In Cart (Click to Remove)' : 'Add to Cart'}</span>
      </button>

      <div className="grid grid-cols-2 gap-2">
        <WishlistButton car={car} variant="button" />
        <button
          type="button"
          onClick={() => handleToggleCompare(car)}
          aria-pressed={comparing}
          className={`inline-flex items-center justify-center gap-2 rounded-[10px] border px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
            comparing
              ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]'
              : 'border-[#CBD5E1] bg-white/80 text-[#123B70] hover:border-[#2563EB] hover:bg-white'
          }`}
        >
          {comparing ? <Check className="h-4 w-4" /> : <GitCompareArrows className="h-4 w-4" />}
          <span>{comparing ? 'Comparing' : 'Compare'}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 pb-24 sm:px-6 lg:px-8 lg:pb-12">
      <Breadcrumb
        items={[
          { label: 'Buy Cars', to: '/buy-cars' },
          { label: car.brand, to: `/buy-cars?brand=${encodeURIComponent(car.brand)}` },
          { label: `${car.model} ${car.variant}` },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] items-start">
        {/* Main Column */}
        <div className="space-y-6 min-w-0">
          <CarGallery images={car.images} title={fullTitle} />

          {/* Header Summary (Mobile/Tablet) */}
          <div className="glass-card p-6 lg:hidden">
            <p className="text-xs font-medium text-[#64748B]">
              {car.brand} · {car.bodyType} · Sample listing
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-[#123B70]">
              {fullTitle}
            </h1>
            <p className="mt-3 font-display text-3xl font-bold text-[#123B70] tabular-nums">
              {formatPrice(car.price)}
            </p>
            <p className="mt-2 text-xs text-[#475569] tabular-nums">
              {formatKilometers(car.kilometers)} · {car.fuelType} · {car.transmission} ·{' '}
              {formatOwnerLabel(car.ownerCount)} · {car.location}
            </p>
            <ActionModule />
          </div>

          {/* Description */}
          <section className="glass-card p-6">
            <h2 className="font-display text-xl font-semibold text-[#123B70]">Vehicle Overview</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
              {car.description}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-[#64748B]">
              <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
              <span>
                All details and pricing represent sample demo inventory for showcase purposes.
              </span>
            </p>
          </section>

          {/* Specifications */}
          <section className="glass-card p-6">
            <h2 className="font-display text-xl font-semibold text-[#123B70]">
              Vehicle Information & Specifications
            </h2>
            <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-4 border-b border-[#CBD5E1]/60 pb-2.5"
                >
                  <dt className="text-xs font-medium text-[#64748B]">{spec.label}</dt>
                  <dd className="text-right text-sm font-semibold text-[#172033] tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Features */}
          <section className="glass-card p-6">
            <h2 className="font-display text-xl font-semibold text-[#123B70]">
              Features & Equipment
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
              {(car.features || []).map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2.5 rounded-[10px] border border-[#E2E8F0] bg-white/70 px-3.5 py-2.5 text-sm text-[#172033]"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sticky Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-20">
          <div className="glass-card hidden p-6 lg:block">
            <p className="text-xs font-medium text-[#64748B]">
              {car.brand} · {car.bodyType} · Sample listing
            </p>
            <h1 className="mt-1 font-display text-xl font-bold leading-snug text-[#123B70]">
              {fullTitle}
            </h1>
            <p className="mt-3 font-display text-3xl font-bold text-[#123B70] tabular-nums">
              {formatPrice(car.price)}
            </p>
            <p className="mt-2 text-xs text-[#475569] tabular-nums">
              {formatKilometers(car.kilometers)} · {car.fuelType} · {car.transmission} ·{' '}
              {formatOwnerLabel(car.ownerCount)} · {car.location}
            </p>
            <ActionModule />
          </div>

          <ContactSeller car={car} />
        </aside>
      </div>

      {/* Similar Cars */}
      {similarCars.length > 0 ? (
        <section className="mt-16 border-t border-[#CBD5E1]/70 pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#123B70]">Similar Cars</h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Matched by body type, brand, and price bracket.
              </p>
            </div>
            <Link to="/buy-cars" className="text-sm font-semibold text-[#2563EB] hover:underline">
              Browse all inventory
            </Link>
          </div>
          <div className="mt-6">
            <CarGrid cars={similarCars} columns={3} />
          </div>
        </section>
      ) : null}

      {/* Mobile Sticky Bottom Contact Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#CBD5E1]/70 bg-white/90 px-4 py-2.5 backdrop-blur-lg lg:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-2 gap-2.5">
          <a href={buildTelUrl()} className="btn-primary h-10 px-3 text-sm">
            <Phone className="h-4 w-4" />
            <span>Call Now</span>
          </a>
          <a
            href={buildWhatsAppUrl({ carTitle: fullTitle })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-[10px] bg-[#16A34A] px-3 text-sm font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
