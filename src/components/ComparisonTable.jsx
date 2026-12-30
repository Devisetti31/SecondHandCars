import React from 'react';
import { Link } from 'react-router-dom';
import { X, MessageCircle, ExternalLink } from 'lucide-react';
import CarImage from './CarImage';
import { formatPrice, formatKilometers, formatOwnerLabel } from '../utils/formatPrice';
import { buildWhatsAppUrl } from '../utils/whatsappMessage';

const ROWS = [
  { key: 'price', label: 'Price', render: (car) => formatPrice(car.price), numeric: true },
  { key: 'year', label: 'Manufacturing Year', render: (car) => car.year, numeric: true },
  { key: 'kilometers', label: 'Kilometers Driven', render: (car) => formatKilometers(car.kilometers), numeric: true },
  { key: 'fuelType', label: 'Fuel Type', render: (car) => car.fuelType },
  { key: 'transmission', label: 'Transmission', render: (car) => car.transmission },
  { key: 'engineCapacity', label: 'Engine / Battery', render: (car) => car.engineCapacity },
  { key: 'mileage', label: 'Mileage / Range', render: (car) => car.mileage },
  { key: 'seatingCapacity', label: 'Seating Capacity', render: (car) => `${car.seatingCapacity} Seats`, numeric: true },
  { key: 'ownerCount', label: 'Previous Owners', render: (car) => formatOwnerLabel(car.ownerCount) },
  { key: 'bodyType', label: 'Body Type', render: (car) => car.bodyType },
  { key: 'location', label: 'Location', render: (car) => car.location },
  { key: 'insuranceValidity', label: 'Insurance', render: (car) => car.insuranceValidity },
  { key: 'condition', label: 'Condition', render: (car) => car.condition },
  { key: 'features', label: 'Key Features', render: (car) => (car.features || []).join(', ') },
];

export default function ComparisonTable({ cars, highlightDiffs, onRemove }) {
  return (
    <div className="glass-card thin-scroll overflow-x-auto bg-white/85">
      <table className="w-full min-w-[680px] border-collapse text-left">
        <thead>
          <tr className="border-b border-[#CBD5E1]/70 bg-[#F1F5F9]/80">
            <th className="sticky left-0 z-10 w-44 min-w-[160px] bg-[#F1F5F9] p-4 text-xs font-semibold text-[#123B70] align-bottom border-r border-[#E2E8F0]">
              Specification
            </th>
            {cars.map((car) => (
              <th key={car.id} className="w-60 min-w-[220px] p-4 align-top">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => onRemove(car.id)}
                    aria-label={`Remove ${car.brand} ${car.model} from comparison`}
                    className="absolute right-2 top-2 z-10 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#475569] shadow-sm hover:text-[#DC2626] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <div className="aspect-[4/3] overflow-hidden rounded-[12px] bg-[#E2E8F0]">
                    <CarImage
                      src={car.images?.[0]}
                      alt={`${car.brand} ${car.model}`}
                      label={`${car.brand} ${car.model}`}
                      sizes="240px"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <p className="mt-3 text-xs font-medium text-[#64748B]">{car.brand}</p>
                <h3 className="font-display text-sm font-semibold text-[#123B70]">
                  {car.model} {car.variant}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link
                    to={`/cars/${car.id}`}
                    className="btn-primary px-2.5 py-1.5 text-xs"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>Details</span>
                  </Link>
                  <a
                    href={buildWhatsAppUrl({ carTitle: `${car.year} ${car.brand} ${car.model}` })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-[10px] border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#16A34A] hover:border-[#16A34A]"
                  >
                    <MessageCircle className="h-3 w-3" />
                    <span>Enquire</span>
                  </a>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E2E8F0]">
          {ROWS.map((row) => {
            const values = cars.map((c) => String(row.render(c)));
            const isDifferent = cars.length > 1 && new Set(values).size > 1;
            const rowHighlight = highlightDiffs && isDifferent;

            return (
              <tr
                key={row.key}
                className={rowHighlight ? 'bg-[#EFF6FF]/90' : 'bg-white/60'}
              >
                <th
                  scope="row"
                  className={`sticky left-0 z-10 border-r border-[#E2E8F0] p-4 text-xs font-semibold text-[#475569] ${
                    rowHighlight ? 'bg-[#DBEAFE]' : 'bg-[#FFFFFF]'
                  }`}
                >
                  <span className="text-[#123B70]">{row.label}</span>
                  {rowHighlight ? (
                    <span className="mt-0.5 block text-[11px] font-medium text-[#2563EB]">
                      Differs
                    </span>
                  ) : null}
                </th>
                {cars.map((car) => (
                  <td
                    key={`${row.key}-${car.id}`}
                    className={`p-4 text-sm text-[#172033] align-top ${
                      row.numeric ? 'tabular-nums font-medium' : ''
                    } ${row.key === 'price' ? 'font-display font-bold text-[#123B70]' : ''}`}
                  >
                    {row.render(car)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
