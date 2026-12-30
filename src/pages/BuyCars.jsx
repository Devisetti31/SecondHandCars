import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, X, GitCompareArrows } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import Breadcrumb from '../components/Breadcrumb';
import FilterSidebar from '../components/FilterSidebar';
import CarGrid from '../components/CarGrid';
import {
  DEFAULT_FILTERS,
  filterCars,
  sortCars,
  getFilterOptions,
} from '../utils/carFilters';
import { formatPriceShort } from '../utils/formatPrice';

const PAGE_SIZE = 9;

const FILTER_LABELS = {
  search: 'Search',
  brand: 'Brand',
  model: 'Model',
  minPrice: 'Min Price',
  maxPrice: 'Max Price',
  minYear: 'Year',
  fuelType: 'Fuel',
  transmission: 'Transmission',
  bodyType: 'Body Type',
  maxKm: 'Max km',
  owners: 'Owners',
  location: 'City',
  registrationType: 'Registration',
};

function readFiltersFromParams(searchParams) {
  const next = { ...DEFAULT_FILTERS };
  Object.keys(DEFAULT_FILTERS).forEach((key) => {
    const val = searchParams.get(key);
    if (val !== null) next[key] = val;
  });
  return next;
}

export default function BuyCars() {
  const { cars, compareCount } = useMarketplace();
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState(() => readFiltersFromParams(searchParams));
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'featured');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setFilters(readFiltersFromParams(searchParams));
    setVisibleCount(PAGE_SIZE);
  }, [searchParams]);

  const options = useMemo(() => getFilterOptions(cars), [cars]);

  const filteredAndSorted = useMemo(() => {
    const filtered = filterCars(cars, filters);
    return sortCars(filtered, sortBy);
  }, [cars, filters, sortBy]);

  const visibleCars = useMemo(
    () => filteredAndSorted.slice(0, visibleCount),
    [filteredAndSorted, visibleCount]
  );

  const activeEntries = useMemo(
    () =>
      Object.entries(filters).filter(
        ([, value]) => value !== '' && value !== null && value !== undefined
      ),
    [filters]
  );

  const syncParams = (nextFilters, nextSort = sortBy) => {
    const params = new URLSearchParams();
    Object.entries(nextFilters).forEach(([key, value]) => {
      if (value !== '' && value !== null && value !== undefined) {
        params.set(key, String(value));
      }
    });
    if (nextSort && nextSort !== 'featured') {
      params.set('sort', nextSort);
    }
    setSearchParams(params, { replace: true });
  };

  const handleFieldChange = (key, value) => {
    const next = { ...filters, [key]: value };
    setFilters(next);
    setVisibleCount(PAGE_SIZE);
    syncParams(next);
  };

  const handleApply = () => {
    syncParams(filters);
    setMobileFiltersOpen(false);
  };

  const handleClear = () => {
    setFilters({ ...DEFAULT_FILTERS });
    setSortBy('featured');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({}, { replace: true });
    setMobileFiltersOpen(false);
  };

  const handleSortChange = (nextSort) => {
    setSortBy(nextSort);
    syncParams(filters, nextSort);
  };

  const formatActiveValue = (key, val) => {
    if (key === 'minPrice' || key === 'maxPrice') return formatPriceShort(Number(val));
    if (key === 'maxKm') return `≤ ${Number(val).toLocaleString('en-IN')} km`;
    if (key === 'minYear') return `${val}+`;
    if (key === 'owners') return val === '3+' ? '3rd+ Owner' : `${val === '1' ? '1st' : '2nd'} Owner`;
    return val;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Buy Cars' }]} />

      <div className="glass-card flex flex-wrap items-end justify-between gap-4 p-5 sm:p-6">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#123B70]">
            Buy Pre-Owned Cars
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Showing{' '}
            <span className="font-semibold text-[#123B70] tabular-nums">
              {filteredAndSorted.length}
            </span>{' '}
            of <span className="tabular-nums">{cars.length}</span> sample listings
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {compareCount > 0 ? (
            <Link to="/compare" className="btn-outline h-10 px-3.5 text-sm whitespace-nowrap">
              <GitCompareArrows className="h-4 w-4" />
              <span>Compare ({compareCount})</span>
            </Link>
          ) : null}

          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="btn-secondary h-10 px-4 text-sm lg:hidden cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filters {activeEntries.length > 0 ? `(${activeEntries.length})` : ''}</span>
          </button>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-cars" className="text-xs font-semibold text-[#475569] whitespace-nowrap">
              Sort by
            </label>
            <select
              id="sort-cars"
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value)}
              className="glass-input h-10 px-3 text-sm font-medium"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="year-desc">Newest First</option>
              <option value="year-asc">Oldest First</option>
              <option value="km-asc">Lowest Kilometers</option>
              <option value="km-desc">Highest Kilometers</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active filter indicators */}
      {activeEntries.length > 0 ? (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {activeEntries.map(([key, val]) => (
            <button
              key={key}
              type="button"
              onClick={() => handleFieldChange(key, '')}
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#CBD5E1] bg-white/80 backdrop-blur px-3 py-1.5 text-xs font-medium text-[#123B70] hover:border-[#DC2626] hover:text-[#DC2626] transition-colors cursor-pointer"
            >
              <span>
                {FILTER_LABELS[key] || key}: {formatActiveValue(key, val)}
              </span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ))}
          <button
            type="button"
            onClick={handleClear}
            className="px-2 py-1 text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
          >
            Clear All
          </button>
        </div>
      ) : null}

      <div className="mt-6 grid gap-6 lg:grid-cols-[276px_minmax(0,1fr)] items-start">
        <div className="hidden lg:block lg:sticky lg:top-20">
          <FilterSidebar
            filters={filters}
            cars={cars}
            options={options}
            onChange={handleFieldChange}
            onApply={handleApply}
            onClear={handleClear}
            activeCount={activeEntries.length}
          />
        </div>

        <div>
          <CarGrid
            cars={visibleCars}
            columns={3}
            onReset={handleClear}
            emptyTitle="No matching cars found"
            emptyDescription="No sample listings match your current filter combination. Clear some filters to explore more vehicles."
          />

          {visibleCount < filteredAndSorted.length ? (
            <div className="mt-10 flex flex-col items-center gap-2">
              <p className="text-xs text-[#64748B] tabular-nums">
                Showing {visibleCars.length} of {filteredAndSorted.length} cars
              </p>
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="btn-outline h-11 px-7 text-sm cursor-pointer"
              >
                Load More Cars
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {mobileFiltersOpen ? (
        <FilterSidebar
          filters={filters}
          cars={cars}
          options={options}
          onChange={handleFieldChange}
          onApply={handleApply}
          onClear={handleClear}
          activeCount={activeEntries.length}
          isMobileDrawer
          onCloseMobile={() => setMobileFiltersOpen(false)}
        />
      ) : null}
    </div>
  );
}
