import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { contactInfo } from '../data/contactInfo';
import { useMarketplace } from '../context/MarketplaceContext';
import Breadcrumb from '../components/Breadcrumb';
import { buildTelUrl, buildWhatsAppUrl, buildMailtoUrl } from '../utils/whatsappMessage';

export default function Contact() {
  const { cars, showToast } = useMarketplace();
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    interestedCar: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [launchedVia, setLaunchedVia] = useState('');

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    const digits = form.mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) next.message = 'Please enter your message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const composeBody = () =>
    [
      'Hello DriveNest,',
      form.interestedCar ? `Interested Car: ${form.interestedCar}` : null,
      `Name: ${form.fullName.trim()}`,
      `Mobile: ${form.mobile.trim()}`,
      `Email: ${form.email.trim()}`,
      `Message: ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const url = buildWhatsAppUrl({
      carTitle: form.interestedCar || undefined,
      message: composeBody(),
    });
    setLaunchedVia('WhatsApp');
    showToast('Opening WhatsApp with your message.', 'success');
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.click();
  };

  const handleEmailSubmit = () => {
    if (!validate()) return;
    const url = buildMailtoUrl({
      subject: form.interestedCar
        ? `DriveNest Enquiry: ${form.interestedCar}`
        : 'DriveNest Contact Enquiry',
      body: composeBody(),
    });
    setLaunchedVia('Email');
    showToast('Opening your email application.', 'success');
    window.location.href = url;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Contact Us' }]} />

      <div className="glass-card p-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#123B70]">
          Contact DriveNest
        </h1>
        <p className="mt-1 text-sm text-[#64748B]">
          Reach out directly by phone, WhatsApp, or email.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[380px_minmax(0,1fr)] items-start">
        {/* Direct Contact Details */}
        <div className="glass-card space-y-5 p-6">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#123B70]">
              Direct Contact Details
            </h2>
            <p className="mt-1 text-xs text-[#64748B]">
              Placeholder business number shown until replaced with your real dealership number.
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
              <div>
                <p className="text-xs font-medium text-[#64748B]">Phone</p>
                <a
                  href={buildTelUrl()}
                  className="font-semibold text-[#123B70] hover:text-[#2563EB] tabular-nums"
                >
                  {contactInfo.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
              <div>
                <p className="text-xs font-medium text-[#64748B]">WhatsApp</p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#123B70] hover:text-[#16A34A] tabular-nums"
                >
                  {contactInfo.whatsappDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
              <div>
                <p className="text-xs font-medium text-[#64748B]">Email</p>
                <a
                  href={buildMailtoUrl()}
                  className="font-semibold text-[#123B70] hover:text-[#2563EB]"
                >
                  {contactInfo.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
              <div>
                <p className="text-xs font-medium text-[#64748B]">Showroom Address</p>
                <p className="text-[#475569]">{contactInfo.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[#CBD5E1]/60 pt-4">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#64748B]" />
              <div className="w-full space-y-1">
                <p className="text-xs font-medium text-[#64748B]">Working Hours</p>
                {contactInfo.workingHours.map((slot) => (
                  <div key={slot.day} className="flex justify-between gap-2 text-xs text-[#475569]">
                    <span>{slot.day}</span>
                    <span className="font-semibold text-[#172033] tabular-nums">{slot.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-2.5 pt-2">
            <a href={buildTelUrl()} className="btn-primary h-11 px-4 text-sm">
              <Phone className="h-4 w-4" />
              <span>Call Now</span>
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-[#16A34A] px-4 text-sm font-semibold text-white shadow-sm hover:bg-[#15803D]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Open WhatsApp</span>
            </a>
            <a href={buildMailtoUrl()} className="btn-secondary h-11 px-4 text-sm">
              <Mail className="h-4 w-4" />
              <span>Send Email</span>
            </a>
          </div>
        </div>

        {/* Enquiry Form */}
        <form onSubmit={handleWhatsAppSubmit} className="glass-card p-6 sm:p-8" noValidate>
          <h2 className="font-display text-xl font-bold text-[#123B70]">Send an Enquiry</h2>
          <p className="mt-1 text-sm text-[#64748B]">
            This website is frontend-only and does not save enquiries on a server. Submitting opens
            WhatsApp or your email app with your pre-filled message.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="c-name" className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Full Name *
              </label>
              <input
                id="c-name"
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Enter your full name"
                className="glass-input h-11 w-full px-3.5 text-sm"
              />
              {errors.fullName ? (
                <p className="mt-1 text-xs text-[#DC2626]">{errors.fullName}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="c-mobile"
                className="mb-1.5 block text-xs font-semibold text-[#475569]"
              >
                Mobile Number *
              </label>
              <input
                id="c-mobile"
                type="tel"
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                placeholder="+91 98XXXXXXXX"
                className="glass-input h-11 w-full px-3.5 text-sm tabular-nums"
              />
              {errors.mobile ? (
                <p className="mt-1 text-xs text-[#DC2626]">{errors.mobile}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="c-email" className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Email Address *
              </label>
              <input
                id="c-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="glass-input h-11 w-full px-3.5 text-sm"
              />
              {errors.email ? (
                <p className="mt-1 text-xs text-[#DC2626]">{errors.email}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="c-car" className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Interested Car (Optional)
              </label>
              <select
                id="c-car"
                value={form.interestedCar}
                onChange={(e) => setForm({ ...form, interestedCar: e.target.value })}
                className="glass-input h-11 w-full px-3.5 text-sm"
              >
                <option value="">General Enquiry</option>
                {cars.map((car) => {
                  const title = `${car.year} ${car.brand} ${car.model} ${car.variant}`;
                  return (
                    <option key={car.id} value={title}>
                      {title}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="c-message" className="mb-1.5 block text-xs font-semibold text-[#475569]">
              Message *
            </label>
            <textarea
              id="c-message"
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell us about your preferred budget, test drive timing, or questions..."
              className="glass-input w-full px-3.5 py-3 text-sm"
            />
            {errors.message ? (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.message}</p>
            ) : null}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="submit"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-[#16A34A] px-6 text-sm font-semibold text-white shadow-sm hover:bg-[#15803D] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send via WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={handleEmailSubmit}
              className="btn-outline h-11 px-6 text-sm cursor-pointer"
            >
              <Mail className="h-4 w-4" />
              <span>Send via Email</span>
            </button>
          </div>

          {launchedVia ? (
            <div className="mt-5 flex items-start gap-2.5 rounded-[10px] border border-[#BBF7D0] bg-[#F0FDF4] p-4 text-sm text-[#166534]">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              <p>
                Your enquiry was prepared for <strong>{launchedVia}</strong>. Nothing was stored on
                a backend server. If the app did not open automatically, please use the direct phone
                or email links on the left.
              </p>
            </div>
          ) : null}
        </form>
      </div>
    </div>
  );
}
