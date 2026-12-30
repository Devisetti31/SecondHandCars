import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Clock, MapPin, XCircle, Trash2, ArrowRight } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import Breadcrumb from '../components/Breadcrumb';
import CarImage from '../components/CarImage';

export default function MyTestDriveRequests() {
  const {
    testDriveRequests,
    cancelTestDriveRequest,
    deleteTestDriveRequest,
    showToast,
  } = useMarketplace();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'My Test Drive Requests' }]} />

      <div className="glass-card flex flex-wrap items-end justify-between gap-4 p-6">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#123B70]">
            My Test Drive Requests
          </h1>
          <p className="mt-1 text-sm text-[#64748B] tabular-nums">
            {testDriveRequests.length} demo{' '}
            {testDriveRequests.length === 1 ? 'request' : 'requests'} stored locally in this
            browser. No real dealer appointments are scheduled.
          </p>
        </div>
        <Link to="/buy-cars" className="btn-primary h-10 px-5 text-sm whitespace-nowrap">
          Browse Cars
        </Link>
      </div>

      <div className="mt-8">
        {testDriveRequests.length === 0 ? (
          <div className="glass-card flex flex-col items-center justify-center px-6 py-20 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
              <CalendarDays className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-lg font-semibold text-[#123B70]">
              No test drive requests yet
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-[#64748B]">
              Open any car details page and scroll to the Book a Test Drive section to submit a
              demo request.
            </p>
            <Link to="/buy-cars" className="btn-primary mt-5 h-11 px-6 text-sm">
              Explore Pre-Owned Cars
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {testDriveRequests.map((req) => {
              const isCancelled = req.status === 'Cancelled';
              return (
                <article
                  key={req.id}
                  className="glass-card flex flex-col gap-5 p-5 sm:flex-row sm:items-center"
                >
                  <Link
                    to={`/cars/${req.carId}`}
                    className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-[12px] border border-[#CBD5E1] bg-[#E2E8F0] sm:w-44"
                  >
                    <CarImage
                      src={req.carImage}
                      alt={req.carTitle}
                      label={req.carTitle}
                      sizes="180px"
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          isCancelled
                            ? 'bg-[#F1F5F9] text-[#64748B]'
                            : 'bg-[#DBEAFE] text-[#123B70]'
                        }`}
                      >
                        {req.status}
                      </span>
                      <span className="text-xs font-semibold text-[#2563EB] tabular-nums">
                        Ref: {req.reference}
                      </span>
                    </div>

                    <h2 className="mt-1.5 font-display text-lg font-bold text-[#123B70]">
                      <Link to={`/cars/${req.carId}`} className="hover:text-[#2563EB]">
                        {req.carTitle}
                      </Link>
                    </h2>

                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#475569]">
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <CalendarDays className="h-3.5 w-3.5 text-[#2563EB]" />
                        {req.preferredDate}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#2563EB]" />
                        {req.timeSlot}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                        {req.location}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-[#64748B]">
                      Requested by <strong className="text-[#475569]">{req.customerName}</strong> ·{' '}
                      <span className="tabular-nums">{req.mobile}</span> · {req.email}
                    </p>
                    {req.notes ? (
                      <p className="mt-1 text-xs italic text-[#64748B]">“{req.notes}”</p>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap gap-2 sm:flex-col sm:items-stretch shrink-0">
                    <Link
                      to={`/cars/${req.carId}`}
                      className="btn-secondary h-9 px-3.5 text-xs whitespace-nowrap"
                    >
                      <span>View Car</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {!isCancelled ? (
                      <button
                        type="button"
                        onClick={() => {
                          cancelTestDriveRequest(req.id);
                          showToast(`Cancelled demo request ${req.reference}.`, 'info');
                        }}
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[10px] border border-[#FDBA74] bg-[#FFF7ED] px-3.5 text-xs font-semibold text-[#C2410C] hover:bg-[#FFEDD5] cursor-pointer whitespace-nowrap"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        <span>Cancel Request</span>
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => {
                        deleteTestDriveRequest(req.id);
                        showToast(`Deleted request ${req.reference}.`, 'info');
                      }}
                      className="btn-danger h-9 px-3.5 text-xs cursor-pointer whitespace-nowrap"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
