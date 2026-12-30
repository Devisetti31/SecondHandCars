import React from 'react';
import { CarFront } from 'lucide-react';
import CarCard from './CarCard';

export default function CarGrid({
  cars,
  columns = 3,
  emptyTitle = 'No vehicles match your search',
  emptyDescription = 'Try adjusting or clearing your filters to view more pre-owned cars.',
  onReset,
  showCompare = true,
  showSellerAction = true,
}) {
  if (!cars || cars.length === 0) {
    return (
      <div className="glass-card flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
          <CarFront className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-lg font-semibold text-[#123B70]">{emptyTitle}</h3>
        <p className="mt-1.5 max-w-md text-sm text-[#64748B]">{emptyDescription}</p>
        {onReset ? (
          <button
            type="button"
            onClick={onReset}
            className="btn-primary mt-5 h-10 px-5 text-sm cursor-pointer"
          >
            Clear All Filters
          </button>
        ) : null}
      </div>
    );
  }

  const gridClass =
    columns === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : columns === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3';

  return (
    <div className={`grid gap-6 ${gridClass}`}>
      {cars.map((car) => (
        <CarCard
          key={car.id}
          car={car}
          showCompare={showCompare}
          showSellerAction={showSellerAction}
        />
      ))}
    </div>
  );
}
