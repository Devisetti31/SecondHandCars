import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CarFront } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import Breadcrumb from '../components/Breadcrumb';
import EMICalculator, { calculateEMI } from '../components/EMI/EMICalculator';
import { formatPrice } from '../utils/formatPrice';

const TENURE_OPTIONS = [12, 24, 36, 48, 60, 72, 84];

export default function EMICalculatorPage() {
  const { cars } = useMarketplace();
  const [selectedCarId, setSelectedCarId] = useState('');
  const [liveValues, setLiveValues] = useState({ loanAmount: 800000, interestRate: 9.5, months: 60 });

  const selectedCar = cars.find((c) => c.id === selectedCarId);
  const initialPrice = selectedCar ? selectedCar.price : 1000000;

  const handleValuesChange = useCallback((vals) => {
    setLiveValues({
      loanAmount: vals.loanAmount,
      interestRate: vals.interestRate,
      months: vals.months,
    });
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'EMI Calculator' }]} />

      <div className="glass-card flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#123B70]">
            Car Loan EMI Calculator
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[#64748B]">
            Plan your pre-owned car budget with accurate reducing-balance EMI estimates. Choose any
            listing below or enter a custom vehicle price.
          </p>
        </div>

        <div className="w-full sm:w-80">
          <label htmlFor="emi-car-picker" className="block text-xs font-semibold text-[#475569]">
            Auto-fill from a listing (optional)
          </label>
          <select
            id="emi-car-picker"
            value={selectedCarId}
            onChange={(e) => setSelectedCarId(e.target.value)}
            className="glass-input mt-1.5 h-10 w-full px-3 text-sm"
          >
            <option value="">Custom Price (₹10,00,000)</option>
            {cars.map((car) => (
              <option key={car.id} value={car.id}>
                {car.year} {car.brand} {car.model} — {formatPrice(car.price)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {selectedCar ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#BFDBFE] bg-[#EFF6FF]/90 px-4 py-3 text-sm">
          <div className="inline-flex items-center gap-2 text-[#123B70]">
            <CarFront className="h-4 w-4 text-[#2563EB]" />
            <span>
              Selected:{' '}
              <strong>
                {selectedCar.year} {selectedCar.brand} {selectedCar.model} {selectedCar.variant}
              </strong>{' '}
              ({formatPrice(selectedCar.price)})
            </span>
          </div>
          <Link
            to={`/cars/${selectedCar.id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline whitespace-nowrap"
          >
            <span>View Car Details</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : null}

      <div className="mt-6">
        <EMICalculator
          initialPrice={initialPrice}
          title={selectedCar ? `EMI Estimate — ${selectedCar.brand} ${selectedCar.model}` : 'Calculate Your Monthly EMI'}
          onValuesChange={handleValuesChange}
        />
      </div>

      {/* Tenure comparison table */}
      <section className="glass-card mt-8 overflow-hidden p-6">
        <div className="mb-4">
          <h2 className="font-display text-xl font-bold text-[#123B70]">Tenure Comparison</h2>
          <p className="mt-1 text-sm text-[#64748B] tabular-nums">
            Illustrative comparison for a loan of{' '}
            <strong className="text-[#123B70]">{formatPrice(liveValues.loanAmount)}</strong> at{' '}
            <strong className="text-[#123B70]">{Number(liveValues.interestRate).toFixed(1)}%</strong>{' '}
            annual interest.
          </p>
        </div>

        <div className="thin-scroll overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#CBD5E1]/70 bg-[#F1F5F9]/80 text-xs font-semibold text-[#123B70]">
                <th className="px-4 py-3">Tenure</th>
                <th className="px-4 py-3 text-right">Monthly EMI</th>
                <th className="px-4 py-3 text-right">Total Interest</th>
                <th className="px-4 py-3 text-right">Total Payable</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] tabular-nums">
              {TENURE_OPTIONS.map((m) => {
                const row = calculateEMI(liveValues.loanAmount, liveValues.interestRate, m);
                const isActive = Math.round(liveValues.months) === m;
                return (
                  <tr
                    key={m}
                    className={isActive ? 'bg-[#EFF6FF]/90 font-semibold' : 'bg-white/60'}
                  >
                    <td className="px-4 py-3 text-[#123B70]">
                      {m} Months ({m / 12} {m === 12 ? 'Year' : 'Years'})
                      {isActive ? (
                        <span className="ml-2 rounded-full bg-[#2563EB] px-2 py-0.5 text-[10px] font-semibold text-white">
                          Selected
                        </span>
                      ) : null}
                    </td>
                    <td className="px-4 py-3 text-right text-[#172033]">
                      {formatPrice(Math.round(row.emi))}
                    </td>
                    <td className="px-4 py-3 text-right text-[#2563EB]">
                      {formatPrice(Math.round(row.totalInterest))}
                    </td>
                    <td className="px-4 py-3 text-right text-[#123B70]">
                      {formatPrice(Math.round(row.totalPayable))}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
