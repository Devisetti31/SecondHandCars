import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CalendarDays, Clock, MapPin, ArrowRight } from 'lucide-react';

export default function BookingConfirmation({ booking, onBookAnother }) {
  return (
    <div className="glass-card border border-[#86EFAC] bg-gradient-to-br from-[#F0FDF4] via-white to-[#EFF6FF]/60 p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <span className="inline-flex items-center rounded-full bg-[#DBEAFE] px-2.5 py-0.5 text-[11px] font-semibold text-[#123B70]">
              Demo Request Submitted
            </span>
            <h3 className="mt-1.5 font-display text-xl font-bold text-[#123B70]">
              Test Drive Request Saved Locally
            </h3>
            <p className="mt-1 text-sm text-[#475569]">
              Reference:{' '}
              <strong className="font-display text-[#123B70] tabular-nums">
                {booking.reference}
              </strong>
            </p>
          </div>
        </div>
      </div>

      <dl className="mt-6 grid gap-4 rounded-[12px] border border-[#CBD5E1]/70 bg-white/85 p-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs text-[#64748B]">Selected Vehicle</dt>
          <dd className="mt-0.5 font-semibold text-[#123B70]">{booking.carTitle}</dd>
        </div>
        <div>
          <dt className="text-xs text-[#64748B]">Customer</dt>
          <dd className="mt-0.5 font-semibold text-[#172033]">
            {booking.customerName} · <span className="tabular-nums">{booking.mobile}</span>
          </dd>
        </div>
        <div className="flex items-start gap-2">
          <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
          <div>
            <dt className="text-xs text-[#64748B]">Requested Date</dt>
            <dd className="mt-0.5 font-semibold text-[#172033] tabular-nums">
              {booking.preferredDate}
            </dd>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
          <div>
            <dt className="text-xs text-[#64748B]">Requested Time Slot</dt>
            <dd className="mt-0.5 font-semibold text-[#172033]">{booking.timeSlot}</dd>
          </div>
        </div>
        <div className="flex items-start gap-2 sm:col-span-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
          <div>
            <dt className="text-xs text-[#64748B]">Preferred Location</dt>
            <dd className="mt-0.5 font-semibold text-[#172033]">{booking.location}</dd>
          </div>
        </div>
      </dl>

      <p className="mt-4 text-xs text-[#64748B]">
        Important: This is a demonstration booking stored in your browser’s LocalStorage. No real
        test drive has been scheduled or confirmed with a dealer.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link to="/my-test-drives" className="btn-primary h-10 px-5 text-sm">
          <span>View My Test Drive Requests</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        {onBookAnother ? (
          <button
            type="button"
            onClick={onBookAnother}
            className="btn-secondary h-10 px-4 text-sm cursor-pointer"
          >
            Submit Another Request
          </button>
        ) : null}
      </div>
    </div>
  );
}
