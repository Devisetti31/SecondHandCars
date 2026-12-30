import React, { useMemo, useState, useEffect } from 'react';
import { RotateCcw, Calculator, Info } from 'lucide-react';
import { formatPrice } from '../../utils/formatPrice';

export function calculateEMI(principal, annualRate, months) {
  const P = Math.max(0, Number(principal) || 0);
  const N = Math.max(1, Math.round(Number(months) || 1));
  const rate = Math.max(0, Number(annualRate) || 0);

  if (P === 0) {
    return {
      emi: 0,
      principal: 0,
      totalInterest: 0,
      totalPayable: 0,
      months: N,
    };
  }

  const R = rate / 12 / 100;
  if (R === 0) {
    const emi = P / N;
    return {
      emi,
      principal: P,
      totalInterest: 0,
      totalPayable: P,
      months: N,
    };
  }

  const factor = Math.pow(1 + R, N);
  const emi = (P * R * factor) / (factor - 1);
  const totalPayable = emi * N;
  const totalInterest = Math.max(0, totalPayable - P);

  return {
    emi,
    principal: P,
    totalInterest,
    totalPayable,
    months: N,
  };
}

const DEFAULT_INTEREST_RATE = 9.5;
const DEFAULT_TENURE_YEARS = 5;

export default function EMICalculator({
  initialPrice = 1000000,
  title = 'EMI Calculator',
  subtitle = 'Estimate your monthly pre-owned car loan payments using reducing-balance interest.',
  compact = false,
  onValuesChange,
}) {
  const safeInitialPrice = Math.max(50000, Number(initialPrice) || 1000000);
  const defaultDownPayment = Math.round((safeInitialPrice * 0.2) / 1000) * 1000;

  const [carPrice, setCarPrice] = useState(safeInitialPrice);
  const [downPayment, setDownPayment] = useState(defaultDownPayment);
  const [interestRate, setInterestRate] = useState(DEFAULT_INTEREST_RATE);
  const [tenureUnit, setTenureUnit] = useState('years'); // 'years' | 'months'
  const [tenureValue, setTenureValue] = useState(DEFAULT_TENURE_YEARS);

  // Sync when parent car selector or route car changes
  useEffect(() => {
    const nextPrice = Math.max(50000, Number(initialPrice) || 1000000);
    setCarPrice(nextPrice);
    setDownPayment(Math.round((nextPrice * 0.2) / 1000) * 1000);
  }, [initialPrice]);

  const maxDownPayment = Math.max(0, Math.round(carPrice * 0.9));
  const clampedDownPayment = Math.min(Math.max(0, downPayment), maxDownPayment);
  const loanAmount = Math.max(0, carPrice - clampedDownPayment);
  const months = tenureUnit === 'years' ? Math.round(tenureValue * 12) : Math.round(tenureValue);

  const result = useMemo(
    () => calculateEMI(loanAmount, interestRate, Math.max(6, Math.min(84, months))),
    [loanAmount, interestRate, months]
  );

  useEffect(() => {
    if (typeof onValuesChange === 'function') {
      onValuesChange({ carPrice, downPayment: clampedDownPayment, loanAmount, interestRate, ...result });
    }
  }, [carPrice, clampedDownPayment, loanAmount, interestRate, result, onValuesChange]);

  const handleUnitChange = (nextUnit) => {
    if (nextUnit === tenureUnit) return;
    if (nextUnit === 'months') {
      setTenureValue(Math.min(84, Math.max(6, Math.round(tenureValue * 12))));
    } else {
      setTenureValue(Math.min(7, Math.max(1, Math.round((tenureValue / 12) * 2) / 2)));
    }
    setTenureUnit(nextUnit);
  };

  const handleReset = () => {
    setCarPrice(safeInitialPrice);
    setDownPayment(defaultDownPayment);
    setInterestRate(DEFAULT_INTEREST_RATE);
    setTenureUnit('years');
    setTenureValue(DEFAULT_TENURE_YEARS);
  };

  const principalPct =
    result.totalPayable > 0 ? Math.round((result.principal / result.totalPayable) * 100) : 100;
  const interestPct = 100 - principalPct;

  // Donut SVG geometry
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const principalStroke = (principalPct / 100) * circumference;

  return (
    <div className={`glass-card ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'}`}>
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#CBD5E1]/70 pb-4">
        <div className="flex items-start gap-3">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] text-[#2563EB]">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#123B70] sm:text-2xl">{title}</h2>
            <p className="mt-0.5 text-sm text-[#64748B]">{subtitle}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="btn-secondary h-9 px-3.5 text-xs whitespace-nowrap cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div className={`mt-6 grid gap-8 ${compact ? 'lg:grid-cols-12' : 'lg:grid-cols-12'}`}>
        {/* Inputs */}
        <div className="space-y-5 lg:col-span-7">
          {/* Car Price */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor={`emi-price-${compact ? 'c' : 'p'}`} className="text-sm font-semibold text-[#172033]">
                Car Price (₹)
              </label>
              <span className="font-display text-sm font-bold text-[#123B70] tabular-nums">
                {formatPrice(carPrice)}
              </span>
            </div>
            <input
              id={`emi-price-${compact ? 'c' : 'p'}`}
              type="number"
              min={50000}
              max={20000000}
              step={5000}
              value={carPrice}
              onChange={(e) => {
                const val = Math.max(0, Number(e.target.value) || 0);
                setCarPrice(val);
              }}
              className="glass-input mt-2 h-10 w-full px-3.5 text-sm font-medium tabular-nums"
            />
          </div>

          {/* Down Payment */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor={`emi-down-${compact ? 'c' : 'p'}`} className="text-sm font-semibold text-[#172033]">
                Down Payment (₹)
              </label>
              <span className="text-xs font-semibold text-[#2563EB] tabular-nums">
                {carPrice > 0 ? Math.round((clampedDownPayment / carPrice) * 100) : 0}% ·{' '}
                {formatPrice(clampedDownPayment)}
              </span>
            </div>
            <input
              id={`emi-down-${compact ? 'c' : 'p'}`}
              type="number"
              min={0}
              max={maxDownPayment}
              step={5000}
              value={clampedDownPayment}
              onChange={(e) => {
                const val = Math.min(maxDownPayment, Math.max(0, Number(e.target.value) || 0));
                setDownPayment(val);
              }}
              className="glass-input mt-2 h-10 w-full px-3.5 text-sm font-medium tabular-nums"
            />
            <input
              type="range"
              aria-label="Down payment slider"
              min={0}
              max={maxDownPayment}
              step={Math.max(1000, Math.round(maxDownPayment / 100 / 1000) * 1000 || 1000)}
              value={clampedDownPayment}
              onChange={(e) => setDownPayment(Number(e.target.value))}
              className="emi-slider mt-3 w-full"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[#64748B] tabular-nums">
              <span>₹0</span>
              <span>{formatPrice(maxDownPayment)} (90%)</span>
            </div>
          </div>

          {/* Loan Amount (Auto) */}
          <div className="flex items-center justify-between rounded-[12px] border border-[#CBD5E1]/70 bg-[#F1F5F9]/85 px-4 py-3">
            <div>
              <p className="text-xs font-medium text-[#64748B]">Loan Amount (Auto-calculated)</p>
              <p className="text-[11px] text-[#64748B]">Car Price − Down Payment</p>
            </div>
            <p className="font-display text-lg font-bold text-[#123B70] tabular-nums">
              {formatPrice(loanAmount)}
            </p>
          </div>

          {/* Annual Interest Rate */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor={`emi-rate-${compact ? 'c' : 'p'}`} className="text-sm font-semibold text-[#172033]">
                Annual Interest Rate (% p.a.)
              </label>
              <span className="font-display text-sm font-bold text-[#2563EB] tabular-nums">
                {Number(interestRate).toFixed(1)}%
              </span>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <input
                type="range"
                aria-label="Interest rate slider"
                min={5}
                max={20}
                step={0.1}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="emi-slider flex-1"
              />
              <input
                id={`emi-rate-${compact ? 'c' : 'p'}`}
                type="number"
                min={0}
                max={25}
                step={0.1}
                value={interestRate}
                onChange={(e) => setInterestRate(Math.min(25, Math.max(0, Number(e.target.value) || 0)))}
                className="glass-input h-9 w-20 px-2.5 text-center text-sm font-semibold tabular-nums"
              />
            </div>
            <div className="mt-1 flex justify-between text-[11px] text-[#64748B] tabular-nums">
              <span>5%</span>
              <span>Default 9.5%</span>
              <span>20%</span>
            </div>
          </div>

          {/* Loan Tenure */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor={`emi-tenure-${compact ? 'c' : 'p'}`} className="text-sm font-semibold text-[#172033]">
                Loan Tenure
              </label>
              <div className="inline-flex rounded-[10px] border border-[#CBD5E1] bg-white/80 p-0.5">
                <button
                  type="button"
                  onClick={() => handleUnitChange('years')}
                  className={`rounded-[8px] px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    tenureUnit === 'years'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#475569] hover:text-[#123B70]'
                  }`}
                >
                  Years
                </button>
                <button
                  type="button"
                  onClick={() => handleUnitChange('months')}
                  className={`rounded-[8px] px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    tenureUnit === 'months'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#475569] hover:text-[#123B70]'
                  }`}
                >
                  Months
                </button>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <input
                type="range"
                aria-label="Loan tenure slider"
                min={tenureUnit === 'years' ? 1 : 6}
                max={tenureUnit === 'years' ? 7 : 84}
                step={tenureUnit === 'years' ? 0.5 : 6}
                value={tenureValue}
                onChange={(e) => setTenureValue(Number(e.target.value))}
                className="emi-slider flex-1"
              />
              <div className="relative flex items-center">
                <input
                  id={`emi-tenure-${compact ? 'c' : 'p'}`}
                  type="number"
                  min={tenureUnit === 'years' ? 0.5 : 6}
                  max={tenureUnit === 'years' ? 7 : 84}
                  step={tenureUnit === 'years' ? 0.5 : 1}
                  value={tenureValue}
                  onChange={(e) => {
                    const max = tenureUnit === 'years' ? 7 : 84;
                    const min = tenureUnit === 'years' ? 0.5 : 6;
                    const val = Number(e.target.value) || min;
                    setTenureValue(Math.min(max, Math.max(min, val)));
                  }}
                  className="glass-input h-9 w-20 px-2.5 text-center text-sm font-semibold tabular-nums"
                />
              </div>
            </div>
            <p className="mt-1 text-[11px] text-[#64748B] tabular-nums">
              {result.months} monthly instalments ({(result.months / 12).toFixed(1)} years)
            </p>
          </div>
        </div>

        {/* Results Panel */}
        <div className="flex flex-col justify-between rounded-[16px] border border-[#CBD5E1]/80 bg-gradient-to-br from-[#FFFFFF] via-[#F8FAFC] to-[#EFF6FF]/90 p-5 sm:p-6 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Estimated Monthly EMI
            </p>
            <p className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#123B70] tabular-nums sm:text-4xl">
              {formatPrice(Math.round(result.emi))}
              <span className="ml-1 text-sm font-medium text-[#64748B]">/mo</span>
            </p>

            {/* Donut Breakdown */}
            <div className="mt-6 flex items-center gap-5">
              <div className="relative h-32 w-32 shrink-0">
                <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" aria-hidden="true">
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="16"
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="16"
                    strokeDasharray={`${principalStroke} ${circumference}`}
                    strokeLinecap="butt"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-display text-sm font-bold text-[#123B70] tabular-nums">
                    {principalPct}%
                  </span>
                  <span className="text-[10px] font-medium text-[#64748B]">Principal</span>
                </div>
              </div>

              <div className="flex-1 space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[#475569]">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
                    Principal
                  </span>
                  <span className="font-semibold text-[#172033] tabular-nums">{principalPct}%</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[#475569]">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" aria-hidden="true" />
                    Interest
                  </span>
                  <span className="font-semibold text-[#172033] tabular-nums">{interestPct}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#CBD5E1]">
                  <div
                    className="h-full bg-[#2563EB] transition-all duration-300"
                    style={{ width: `${principalPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Totals List */}
            <dl className="mt-6 space-y-3 border-t border-[#CBD5E1]/70 pt-4 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#475569]">Total Loan Amount</dt>
                <dd className="font-semibold text-[#172033] tabular-nums">
                  {formatPrice(Math.round(result.principal))}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#475569]">Total Interest Payable</dt>
                <dd className="font-semibold text-[#2563EB] tabular-nums">
                  {formatPrice(Math.round(result.totalInterest))}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-[#CBD5E1]/70 pt-3">
                <dt className="font-semibold text-[#123B70]">Total Amount Payable</dt>
                <dd className="font-display text-base font-bold text-[#123B70] tabular-nums">
                  {formatPrice(Math.round(result.totalPayable))}
                </dd>
              </div>
            </dl>
          </div>

          <p className="mt-5 flex items-start gap-2 rounded-[10px] border border-[#CBD5E1]/60 bg-white/75 p-3 text-[11px] leading-relaxed text-[#64748B]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
            <span>
              Illustrative estimate only (default {DEFAULT_INTEREST_RATE}% p.a.). Actual financing
              rates, processing fees, and loan approval depend on the lender and borrower
              eligibility.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
