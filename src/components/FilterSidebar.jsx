import React, { useMemo } from 'react';
import { X, RotateCcw, SlidersHorizontal } from 'lucide-react';

export default function FilterSidebar({
  filters,
  cars,
  options,
  onChange,
  onApply,
  onClear,
  activeCount = 0,
  isMobileDrawer = false,
  onCloseMobile,
}) {
  const modelOptions = useMemo(() => {
    const subset = filters.brand ? cars.filter((c) => c.brand === filters.brand) : cars;
    return [...new Set(subset.map((c) => c.model))].sort();
  }, [cars, filters.brand]);

  const inputClass = 'glass-input h-10 w-full px-3 text-sm';
  const labelClass = 'mb-1 block text-xs font-semibold text-[#475569]';

  const content = (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-[#CBD5E1]/70 pb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
          <h2 className="font-display text-base font-semibold text-[#123B70]">
            Filters{' '}
            {activeCount > 0 ? (
              <span className="text-xs font-normal text-[#64748B]">({activeCount} active)</span>
            ) : null}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          {activeCount > 0 ? (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Clear</span>
            </button>
          ) : null}
          {isMobileDrawer && onCloseMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close filters"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] border border-[#CBD5E1] bg-white/80 text-[#123B70] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Keyword Search */}
      <div>
        <label htmlFor={`f-search-${isMobileDrawer ? 'm' : 'd'}`} className={labelClass}>
          Keyword
        </label>
        <input
          id={`f-search-${isMobileDrawer ? 'm' : 'd'}`}
          type="search"
          value={filters.search}
          onChange={(e) => onChange('search', e.target.value)}
          placeholder="Search model, city, variant..."
          className={inputClass}
        />
      </div>

      {/* Brand */}
      <div>
        <label htmlFor={`f-brand-${isMobileDrawer ? 'm' : 'd'}`} className={labelClass}>
          Brand
        </label>
        <select
          id={`f-brand-${isMobileDrawer ? 'm' : 'd'}`}
          value={filters.brand}
          onChange={(e) => {
            onChange('brand', e.target.value);
            onChange('model', '');
          }}
          className={inputClass}
        >
          <option value="">All Brands</option>
          {options.brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      {/* Model */}
      <div>
        <label htmlFor={`f-model-${isMobileDrawer ? 'm' : 'd'}`} className={labelClass}>
          Model
        </label>
        <select
          id={`f-model-${isMobileDrawer ? 'm' : 'd'}`}
          value={filters.model}
          onChange={(e) => onChange('model', e.target.value)}
          className={inputClass}
        >
          <option value="">All Models</option>
          {modelOptions.map((model) => (
            <option key={model} value={model}>
              {model}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div>
        <span className={labelClass}>Price Range (INR)</span>
        <div className="grid grid-cols-2 gap-2">
          <select
            aria-label="Minimum price"
            value={filters.minPrice}
            onChange={(e) => onChange('minPrice', e.target.value)}
            className={inputClass}
          >
            <option value="">Min</option>
            <option value="200000">₹2 Lakh</option>
            <option value="300000">₹3 Lakh</option>
            <option value="500000">₹5 Lakh</option>
            <option value="800000">₹8 Lakh</option>
            <option value="1200000">₹12 Lakh</option>
            <option value="2000000">₹20 Lakh</option>
          </select>
          <select
            aria-label="Maximum price"
            value={filters.maxPrice}
            onChange={(e) => onChange('maxPrice', e.target.value)}
            className={inputClass}
          >
            <option value="">Max</option>
            <option value="300000">₹3 Lakh</option>
            <option value="500000">₹5 Lakh</option>
            <option value="800000">₹8 Lakh</option>
            <option value="1200000">₹12 Lakh</option>
            <option value="2000000">₹20 Lakh</option>
            <option value="3500000">₹35 Lakh</option>
            <option value="6000000">₹60 Lakh</option>
          </select>
        </div>
      </div>

      {/* Year & Kilometers */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label htmlFor={`f-year-${isMobileDrawer ? 'm' : 'd'}`} className={labelClass}>
            Min Year
          </label>
          <select
            id={`f-year-${isMobileDrawer ? 'm' : 'd'}`}
            value={filters.minYear}
            onChange={(e) => onChange('minYear', e.target.value)}
            className={inputClass}
          >
            <option value="">Any</option>
            {options.years.map((year) => (
              <option key={year} value={year}>
                {year}+
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`f-km-${isMobileDrawer ? 'm' : 'd'}`} className={labelClass}>
            Max km
          </label>
          <select
            id={`f-km-${isMobileDrawer ? 'm' : 'd'}`}
            value={filters.maxKm}
            onChange={(e) => onChange('maxKm', e.target.value)}
            className={inputClass}
          >
            <option value="">Any</option>
            <option value="20000">20,000 km</option>
            <option value="35000">35,000 km</option>
            <option value="50000">50,000 km</option>
            <option value="75000">75,000 km</option>
          </select>
        </div>
      </div>

      {/* Fuel & Transmission */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label htmlFor={`f-fuel-${isMobileDrawer ? 'm' : 'd'}`} className={labelClass}>
            Fuel Type
          </label>
          <select
            id={`f-fuel-${isMobileDrawer ? 'm' : 'd'}`}
            value={filters.fuelType}
            onChange={(e) => onChange('fuelType', e.target.value)}
            className={inputClass}
          >
            <option value="">Any</option>
            {options.fuelTypes.map((fuel) => (
              <option key={fuel} value={fuel}>
                {fuel}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`f-trans-${isMobileDrawer ? 'm' : 'd'}`} className={labelClass}>
            Transmission
          </label>
          <select
            id={`f-trans-${isMobileDrawer ? 'm' : 'd'}`}
            value={filters.transmission}
            onChange={(e) => onChange('transmission', e.target.value)}
            className={inputClass}
          >
            <option value="">Any</option>
            {options.transmissions.map((trans) => (
              <option key={trans} value={trans}>
                {trans}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Body Type */}
      <div>
        <label htmlFor={`f-body-${isMobileDrawer ? 'm' : 'd'}`} className={labelClass}>
          Body Type
        </label>
        <select
          id={`f-body-${isMobileDrawer ? 'm' : 'd'}`}
          value={filters.bodyType}
          onChange={(e) => onChange('bodyType', e.target.value)}
          className={inputClass}
        >
          <option value="">All Body Types</option>
          {options.bodyTypes.map((body) => (
            <option key={body} value={body}>
              {body}
            </option>
          ))}
        </select>
      </div>

      {/* Owners & Registration */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label htmlFor={`f-owners-${isMobileDrawer ? 'm' : 'd'}`} className={labelClass}>
            Owners
          </label>
          <select
            id={`f-owners-${isMobileDrawer ? 'm' : 'd'}`}
            value={filters.owners}
            onChange={(e) => onChange('owners', e.target.value)}
            className={inputClass}
          >
            <option value="">Any</option>
            <option value="1">1st Owner</option>
            <option value="2">2nd Owner</option>
            <option value="3+">3rd+ Owner</option>
          </select>
        </div>
        <div>
          <label htmlFor={`f-reg-${isMobileDrawer ? 'm' : 'd'}`} className={labelClass}>
            Registration
          </label>
          <select
            id={`f-reg-${isMobileDrawer ? 'm' : 'd'}`}
            value={filters.registrationType}
            onChange={(e) => onChange('registrationType', e.target.value)}
            className={inputClass}
          >
            <option value="">Any</option>
            {options.registrationTypes.map((reg) => (
              <option key={reg} value={reg}>
                {reg}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Location */}
      <div>
        <label htmlFor={`f-city-${isMobileDrawer ? 'm' : 'd'}`} className={labelClass}>
          Location
        </label>
        <select
          id={`f-city-${isMobileDrawer ? 'm' : 'd'}`}
          value={filters.location}
          onChange={(e) => onChange('location', e.target.value)}
          className={inputClass}
        >
          <option value="">All Cities</option>
          {options.locations.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-2 grid gap-2 border-t border-[#CBD5E1]/70 pt-3">
        <button
          type="button"
          onClick={onApply}
          className="btn-primary h-10 w-full px-4 text-sm cursor-pointer"
        >
          Apply Filters
        </button>
        <button
          type="button"
          onClick={onClear}
          className="btn-secondary h-10 w-full px-4 text-sm cursor-pointer"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  );

  if (isMobileDrawer) {
    return (
      <div
        className="fixed inset-0 z-50 flex lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Car filters"
      >
        <div
          className="fixed inset-0 bg-[#123B70]/40 backdrop-blur-xs"
          onClick={onCloseMobile}
        />
        <div className="relative ml-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white/92 backdrop-blur-xl p-5 shadow-2xl border-l border-white/70">
          {content}
        </div>
      </div>
    );
  }

  return <aside className="glass-card p-5">{content}</aside>;
}
