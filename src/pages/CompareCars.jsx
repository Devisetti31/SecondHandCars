import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, GitCompareArrows } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import Breadcrumb from '../components/Breadcrumb';
import ComparisonTable from '../components/ComparisonTable';

export default function CompareCars() {
  const {
    cars,
    compareCars,
    compareCount,
    maxCompare,
    addToCompare,
    removeFromCompare,
    clearCompare,
    showToast,
  } = useMarketplace();

  const [highlightDiffs, setHighlightDiffs] = useState(true);
  const [selectedCarId, setSelectedCarId] = useState('');

  const availableToAdd = useMemo(
    () => cars.filter((car) => !compareCars.some((c) => c.id === car.id)),
    [cars, compareCars]
  );

  const handleAddCar = () => {
    if (!selectedCarId) return;
    const status = addToCompare(selectedCarId);
    if (status === 'limit') {
      showToast(`You can compare up to ${maxCompare} cars at once.`, 'warning');
    } else if (status === 'added') {
      const car = cars.find((c) => c.id === selectedCarId);
      showToast(`Added ${car?.brand} ${car?.model} to comparison.`, 'success');
      setSelectedCarId('');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Compare Cars' }]} />

      <div className="glass-card flex flex-wrap items-end justify-between gap-4 p-6">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#123B70]">
            Compare Cars
          </h1>
          <p className="mt-1 text-sm text-[#64748B] tabular-nums">
            Compare up to {maxCompare} pre-owned cars side-by-side ({compareCount} / {maxCompare}{' '}
            selected).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {compareCount > 1 ? (
            <label className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-[#CBD5E1] bg-white/80 px-3 text-sm text-[#172033] cursor-pointer">
              <input
                type="checkbox"
                checked={highlightDiffs}
                onChange={(e) => setHighlightDiffs(e.target.checked)}
                className="h-4 w-4 accent-[#2563EB]"
              />
              <span>Highlight differences</span>
            </label>
          ) : null}

          {compareCount > 0 ? (
            <button
              type="button"
              onClick={() => {
                clearCompare();
                showToast('Cleared all compared cars.', 'info');
              }}
              className="btn-danger h-10 px-4 text-sm cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
              <span>Clear All</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Add car toolbar */}
      {compareCount < maxCompare ? (
        <div className="glass-card mt-6 flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
          <label
            htmlFor="compare-select"
            className="text-sm font-semibold text-[#123B70] whitespace-nowrap"
          >
            Add a vehicle:
          </label>
          <select
            id="compare-select"
            value={selectedCarId}
            onChange={(e) => setSelectedCarId(e.target.value)}
            className="glass-input h-10 flex-1 px-3 text-sm"
          >
            <option value="">Choose a car to compare...</option>
            {availableToAdd.map((car) => (
              <option key={car.id} value={car.id}>
                {car.year} {car.brand} {car.model} {car.variant} — {car.fuelType} ({car.location})
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleAddCar}
            disabled={!selectedCarId}
            className="btn-primary h-10 px-5 text-sm cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add to Compare</span>
          </button>
        </div>
      ) : null}

      <div className="mt-8">
        {compareCars.length === 0 ? (
          <div className="glass-card flex flex-col items-center justify-center px-6 py-20 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
              <GitCompareArrows className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-lg font-semibold text-[#123B70]">
              No cars selected for comparison
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-[#64748B]">
              Pick a vehicle from the selector above or click Compare on any listing while browsing
              the catalog.
            </p>
            <Link to="/buy-cars" className="btn-primary mt-5 h-11 px-6 text-sm">
              Browse Inventory
            </Link>
          </div>
        ) : (
          <ComparisonTable
            cars={compareCars}
            highlightDiffs={highlightDiffs}
            onRemove={(id) => {
              removeFromCompare(id);
              showToast('Removed car from comparison.', 'info');
            }}
          />
        )}
      </div>
    </div>
  );
}
