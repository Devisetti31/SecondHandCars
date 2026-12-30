import React, { useState } from 'react';
import { CalendarDays, Clock, MapPin, Send } from 'lucide-react';
import BookingConfirmation from './BookingConfirmation';

const TIME_SLOTS = [
  '10:00 AM – 11:00 AM',
  '11:30 AM – 12:30 PM',
  '02:00 PM – 03:00 PM',
  '03:30 PM – 04:30 PM',
  '05:00 PM – 06:00 PM',
];

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function TestDriveForm({ car, onBook }) {
  const carTitle = `${car.year} ${car.brand} ${car.model} ${car.variant}`;
  const todayISO = getTodayISO();

  const [form, setForm] = useState({
    customerName: '',
    mobile: '',
    email: '',
    preferredDate: '',
    timeSlot: TIME_SLOTS[0],
    location: car.location || '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.customerName.trim()) {
      next.customerName = 'Please enter your full name.';
    }
    const cleanPhone = form.mobile.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      next.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.preferredDate) {
      next.preferredDate = 'Please select a preferred date.';
    } else if (form.preferredDate < todayISO) {
      next.preferredDate = 'Past dates are not allowed. Choose today or a future date.';
    }
    if (!form.timeSlot) {
      next.timeSlot = 'Please pick a preferred time slot.';
    }
    if (!form.location.trim()) {
      next.location = 'Please enter a preferred test drive location.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const booking = onBook({
      carId: car.id,
      carTitle,
      carImage: car.images?.[0] || '',
      customerName: form.customerName.trim(),
      mobile: form.mobile.replace(/\D/g, ''),
      email: form.email.trim(),
      preferredDate: form.preferredDate,
      timeSlot: form.timeSlot,
      location: form.location.trim(),
      notes: form.notes.trim(),
    });

    setConfirmedBooking(booking);
    setForm({
      customerName: '',
      mobile: '',
      email: '',
      preferredDate: '',
      timeSlot: TIME_SLOTS[0],
      location: car.location || '',
      notes: '',
    });
  };

  if (confirmedBooking) {
    return (
      <BookingConfirmation
        booking={confirmedBooking}
        onBookAnother={() => setConfirmedBooking(null)}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="glass-card p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#CBD5E1]/70 pb-4">
        <div className="flex items-start gap-3">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] text-[#2563EB]">
            <CalendarDays className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#123B70] sm:text-2xl">
              Book a Test Drive
            </h2>
            <p className="mt-0.5 text-sm text-[#64748B]">
              Submit a local demo request for the{' '}
              <strong className="text-[#172033]">{carTitle}</strong>.
            </p>
          </div>
        </div>
        <span className="rounded-full border border-[#CBD5E1] bg-white/80 px-3 py-1 text-[11px] font-semibold text-[#475569]">
          Demo Request Only
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="td-car" className="block text-xs font-semibold text-[#475569]">
            Selected Car
          </label>
          <input
            id="td-car"
            type="text"
            readOnly
            value={carTitle}
            className="glass-input mt-1.5 h-10 w-full bg-[#F1F5F9]/90 px-3 text-sm font-semibold text-[#123B70]"
          />
        </div>

        <div>
          <label htmlFor="td-name" className="block text-xs font-semibold text-[#475569]">
            Customer Name *
          </label>
          <input
            id="td-name"
            type="text"
            value={form.customerName}
            onChange={(e) => setField('customerName', e.target.value)}
            placeholder="Your full name"
            className="glass-input mt-1.5 h-10 w-full px-3 text-sm"
          />
          {errors.customerName ? (
            <p className="mt-1 text-xs text-[#DC2626]">{errors.customerName}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="td-mobile" className="block text-xs font-semibold text-[#475569]">
            Mobile Number *
          </label>
          <input
            id="td-mobile"
            type="tel"
            value={form.mobile}
            onChange={(e) => setField('mobile', e.target.value)}
            placeholder="10-digit mobile number"
            className="glass-input mt-1.5 h-10 w-full px-3 text-sm tabular-nums"
          />
          {errors.mobile ? <p className="mt-1 text-xs text-[#DC2626]">{errors.mobile}</p> : null}
        </div>

        <div>
          <label htmlFor="td-email" className="block text-xs font-semibold text-[#475569]">
            Email Address *
          </label>
          <input
            id="td-email"
            type="email"
            value={form.email}
            onChange={(e) => setField('email', e.target.value)}
            placeholder="you@example.com"
            className="glass-input mt-1.5 h-10 w-full px-3 text-sm"
          />
          {errors.email ? <p className="mt-1 text-xs text-[#DC2626]">{errors.email}</p> : null}
        </div>

        <div>
          <label htmlFor="td-date" className="block text-xs font-semibold text-[#475569]">
            Preferred Date *
          </label>
          <input
            id="td-date"
            type="date"
            min={todayISO}
            value={form.preferredDate}
            onChange={(e) => setField('preferredDate', e.target.value)}
            className="glass-input mt-1.5 h-10 w-full px-3 text-sm tabular-nums"
          />
          {errors.preferredDate ? (
            <p className="mt-1 text-xs text-[#DC2626]">{errors.preferredDate}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="td-slot" className="block text-xs font-semibold text-[#475569]">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-[#2563EB]" />
              Preferred Time Slot *
            </span>
          </label>
          <select
            id="td-slot"
            value={form.timeSlot}
            onChange={(e) => setField('timeSlot', e.target.value)}
            className="glass-input mt-1.5 h-10 w-full px-3 text-sm"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.timeSlot ? (
            <p className="mt-1 text-xs text-[#DC2626]">{errors.timeSlot}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="td-location" className="block text-xs font-semibold text-[#475569]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
              Preferred Location *
            </span>
          </label>
          <input
            id="td-location"
            type="text"
            value={form.location}
            onChange={(e) => setField('location', e.target.value)}
            placeholder="Area or showroom location"
            className="glass-input mt-1.5 h-10 w-full px-3 text-sm"
          />
          {errors.location ? (
            <p className="mt-1 text-xs text-[#DC2626]">{errors.location}</p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="td-notes" className="block text-xs font-semibold text-[#475569]">
            Additional Notes (optional)
          </label>
          <textarea
            id="td-notes"
            rows={3}
            value={form.notes}
            onChange={(e) => setField('notes', e.target.value)}
            placeholder="Any specific questions or preferred route..."
            className="glass-input mt-1.5 w-full px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#CBD5E1]/70 pt-5">
        <p className="max-w-md text-xs text-[#64748B]">
          This form stores a demo request in your browser only. No real appointment is scheduled
          with a dealer.
        </p>
        <button type="submit" className="btn-primary h-11 px-6 text-sm cursor-pointer">
          <Send className="h-4 w-4" />
          <span>Submit Test Drive Request</span>
        </button>
      </div>
    </form>
  );
}
