import React from 'react';
import { Link } from 'react-router-dom';
import { GitCompareArrows, Phone, Check, ShoppingCart, MapPin } from 'lucide-react';
import CarImage from './CarImage';
import WishlistButton from './WishlistButton';
import { useMarketplace } from '../context/MarketplaceContext';
import { formatPriceShort, formatKilometers, formatOwnerLabel } from '../utils/formatPrice';
import { buildWhatsAppUrl } from '../utils/whatsappMessage';

export default function CarCard({ car, showCompare = true, showSellerAction = true }) {
  const { isInCompare, handleToggleCompare, isInCart, handleToggleCart } = useMarketplace();
  const comparing = isInCompare(car.id);
  const inCart = isInCart(car.id);

  const onCompareClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleToggleCompare(car);
  };

  const onCartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleToggleCart(car);
  };

  return (
    <article className="glass-card-hover group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E2E8F0]">
        <Link to={`/cars/${car.id}`} className="block h-full w-full">
          <CarImage
            src={car.images?.[0]}
            alt={`${car.year} ${car.brand} ${car.model} ${car.variant}`}
            label={`${car.brand} ${car.model}`}
            sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 400px"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </Link>

        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#123B70]/55 to-transparent" />

        {car.featured ? (
          <span className="pointer-events-none absolute left-3 top-3 text-xs font-semibold tracking-wide text-white drop-shadow">
            Featured
          </span>
        ) : car.verified ? (
          <span className="pointer-events-none absolute left-3 top-3 text-xs font-medium text-white/95 drop-shadow">
            Sample · Verified
          </span>
        ) : null}

        <div className="absolute right-3 top-3">
          <WishlistButton car={car} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#64748B] truncate">
            {car.brand}
            <span className="mx-1.5 text-[#94A3B8]" aria-hidden="true">·</span>
            {car.bodyType}
          </p>
          <h3 className="mt-0.5 font-display text-base font-semibold leading-snug text-[#172033] truncate">
            <Link to={`/cars/${car.id}`} className="hover:text-[#2563EB] transition-colors">
              {car.model} {car.variant}
            </Link>
          </h3>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-[#475569] tabular-nums">
          <span>{car.year}</span>
          <span className="text-[#94A3B8]" aria-hidden="true">·</span>
          <span>{formatKilometers(car.kilometers)}</span>
          <span className="text-[#94A3B8]" aria-hidden="true">·</span>
          <span>{car.fuelType}</span>
          <span className="text-[#94A3B8]" aria-hidden="true">·</span>
          <span>{car.transmission}</span>
        </div>

        <div className="mt-1.5 flex flex-wrap items-center gap-x-1.5 text-xs text-[#64748B]">
          <span>{formatOwnerLabel(car.ownerCount)}</span>
          <span className="text-[#94A3B8]" aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3 text-[#94A3B8]" aria-hidden="true" />
            {car.location}
          </span>
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between gap-2 border-t border-[#CBD5E1]/60 pt-3">
            <div>
              <p className="font-display text-lg font-bold text-[#123B70] tabular-nums">
                {formatPriceShort(car.price)}
              </p>
              <p className="text-[11px] text-[#64748B]">Sample price</p>
            </div>
            {showCompare ? (
              <button
                type="button"
                onClick={onCompareClick}
                aria-pressed={comparing}
                className={`inline-flex items-center gap-1.5 rounded-[10px] border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  comparing
                    ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]'
                    : 'border-[#CBD5E1] bg-white/80 text-[#475569] hover:border-[#2563EB] hover:text-[#123B70]'
                }`}
              >
                {comparing ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <GitCompareArrows className="h-3.5 w-3.5" />
                )}
                <span>{comparing ? 'Comparing' : 'Compare'}</span>
              </button>
            ) : null}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onCartClick}
              aria-pressed={inCart}
              className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-[10px] px-3 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                inCart
                  ? 'bg-[#16A34A] text-white shadow-sm hover:bg-[#15803D]'
                  : 'bg-[#2563EB] text-white shadow-sm hover:bg-[#1D4ED8]'
              }`}
            >
              {inCart ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <ShoppingCart className="h-3.5 w-3.5" />
              )}
              <span>{inCart ? 'In Cart' : 'Add to Cart'}</span>
            </button>
            <Link
              to={`/cars/${car.id}`}
              className="btn-secondary h-9 px-3 text-xs whitespace-nowrap"
            >
              View Details
            </Link>
          </div>

          {showSellerAction ? (
            <a
              href={buildWhatsAppUrl({ carTitle: `${car.year} ${car.brand} ${car.model} ${car.variant}` })}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-[10px] border border-[#CBD5E1]/80 bg-white/65 px-3 text-xs font-medium text-[#123B70] transition-colors hover:border-[#16A34A] hover:bg-white hover:text-[#16A34A] whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Contact Seller</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
