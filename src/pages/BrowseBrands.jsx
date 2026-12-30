import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import Breadcrumb from '../components/Breadcrumb';
import BrandMark from '../components/BrandMark';
import CarGrid from '../components/CarGrid';

export default function BrowseBrands() {
  const { brands, cars } = useMarketplace();
  const [selectedBrand, setSelectedBrand] = useState('');

  const brandMeta = useMemo(() => {
    const map = {};
    brands.forEach((brand) => {
      const matching = cars.filter((car) => car.brand === brand.name);
      const models = [...new Set(matching.map((car) => car.model))].sort();
      map[brand.name] = {
        count: matching.length,
        models,
        cars: matching,
      };
    });
    return map;
  }, [brands, cars]);

  const activeCars = selectedBrand ? brandMeta[selectedBrand]?.cars || [] : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Browse by Brand' }]} />

      <div className="glass-card p-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#123B70]">
          Browse by Brand
        </h1>
        <p className="mt-1 text-sm text-[#64748B]">
          Explore all 12 manufacturers available in our sample inventory. Click a brand to filter its
          models right here.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {brands.map((brand) => {
          const info = brandMeta[brand.name] || { count: 0, models: [] };
          const isSelected = selectedBrand === brand.name;

          return (
            <button
              key={brand.id}
              type="button"
              onClick={() => setSelectedBrand(isSelected ? '' : brand.name)}
              aria-pressed={isSelected}
              className={`glass-card-hover flex flex-col p-5 text-left cursor-pointer ${
                isSelected
                  ? '!border-[#2563EB] !bg-[#EFF6FF]/90 ring-2 ring-[#2563EB]/20'
                  : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <BrandMark brand={brand} size="md" />
                <span className="text-xs font-semibold text-[#64748B] tabular-nums">
                  {info.count} {info.count === 1 ? 'car' : 'cars'}
                </span>
              </div>

              <h2 className="mt-4 font-display text-lg font-semibold text-[#123B70]">
                {brand.name}
              </h2>
              <p className="mt-0.5 text-xs text-[#64748B]">{brand.tagline}</p>

              <p className="mt-3 border-t border-[#CBD5E1]/60 pt-3 text-xs text-[#475569]">
                Models: {info.models.join(', ') || 'None currently listed'}
              </p>
            </button>
          );
        })}
      </div>

      {selectedBrand ? (
        <section className="mt-12 border-t border-[#CBD5E1]/70 pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#123B70]">
                {selectedBrand} Vehicles
              </h2>
              <p className="mt-1 text-sm text-[#64748B] tabular-nums">
                Showing {activeCars.length} sample {activeCars.length === 1 ? 'listing' : 'listings'}.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setSelectedBrand('')}
                className="text-sm font-medium text-[#64748B] hover:text-[#123B70] cursor-pointer"
              >
                Clear Selection
              </button>
              <Link
                to={`/buy-cars?brand=${encodeURIComponent(selectedBrand)}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
              >
                <span>Open in Buy Cars</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-6">
            <CarGrid cars={activeCars} columns={3} />
          </div>
        </section>
      ) : null}
    </div>
  );
}
