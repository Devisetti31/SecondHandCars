import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, ShieldCheck, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { contactInfo } from '../data/contactInfo';
import { buildTelUrl, buildWhatsAppUrl, buildMailtoUrl } from '../utils/whatsappMessage';
import { useMarketplace } from '../context/MarketplaceContext';

export default function ContactSeller({ car }) {
  const { showToast } = useMarketplace();
  const carTitle = car ? `${car.year} ${car.brand} ${car.model} ${car.variant}` : '';

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    message: carTitle
      ? `Hello DriveNest, I am interested in the ${carTitle}. Please share availability and inspection details.`
      : '',
  });
  const [errors, setErrors] = useState({});
  const [submittedVia, setSubmittedVia] = useState('');

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    const digits = form.mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) next.message = 'Please write a short message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const composeText = () =>
    [
      `Hello DriveNest,`,
      carTitle ? `Interested Vehicle: ${carTitle}` : null,
      `Name: ${form.fullName.trim()}`,
      `Mobile: ${form.mobile.trim()}`,
      `Email: ${form.email.trim()}`,
      `Message: ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

  const handleWhatsAppEnquiry = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const url = buildWhatsAppUrl({ carTitle, message: composeText() });
    setSubmittedVia('WhatsApp');
    showToast('Opening WhatsApp with your pre-filled enquiry.', 'success');
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.click();
  };

  const handleEmailEnquiry = () => {
    if (!validate()) return;
    const url = buildMailtoUrl({
      subject: carTitle ? `Enquiry: ${carTitle}` : 'DriveNest Vehicle Enquiry',
      body: composeText(),
    });
    setSubmittedVia('Email');
    showToast('Opening your email client with your enquiry.', 'success');
    window.location.href = url;
  };

  return (
    <div className="glass-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#64748B]">
            {car?.seller?.type || 'Dealership'} Seller
          </p>
          <h3 className="mt-0.5 font-display text-base font-semibold text-[#123B70]">
            {car?.seller?.name || 'DriveNest Sales Desk'}
          </h3>
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#475569]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
            <span>{car?.seller?.location || contactInfo.shortAddress}</span>
          </p>
        </div>
        {car?.seller?.verified ? (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#16A34A] whitespace-nowrap shrink-0">
            <ShieldCheck className="h-4 w-4" />
            <span>Verified</span>
          </span>
        ) : null}
      </div>

      <div className="mt-4 space-y-1 border-t border-[#CBD5E1]/60 pt-4 text-xs text-[#475569]">
        <p>
          Contact:{' '}
          <span className="font-semibold text-[#123B70] tabular-nums">
            {contactInfo.phoneDisplay}
          </span>
        </p>
        <p className="text-[#64748B]">
          Placeholder contact configured in{' '}
          <code className="font-mono text-[11px]">src/data/contactInfo.js</code>.
        </p>
      </div>

      <div className="mt-4 grid gap-2.5">
        <a href={buildTelUrl()} className="btn-primary h-11 w-full px-4 text-sm">
          <Phone className="h-4 w-4" />
          <span>Call Now</span>
        </a>
        <a
          href={buildWhatsAppUrl({ carTitle })}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-[#16A34A] px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#15803D]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp Seller</span>
        </a>
        <button
          type="button"
          onClick={() => {
            setShowForm((prev) => !prev);
            setSubmittedVia('');
          }}
          className="btn-secondary h-11 w-full px-4 text-sm cursor-pointer"
        >
          <Send className="h-4 w-4" />
          <span>{showForm ? 'Hide Enquiry Form' : 'Send Enquiry'}</span>
        </button>
      </div>

      {showForm ? (
        <form
          onSubmit={handleWhatsAppEnquiry}
          className="mt-5 space-y-3 border-t border-[#CBD5E1]/60 pt-4 animate-fade-in"
          noValidate
        >
          <p className="text-xs text-[#64748B]">
            This frontend-only form does not store data on a server. Choose WhatsApp or Email to send
            your enquiry directly.
          </p>

          <div>
            <label htmlFor="seller-name" className="mb-1 block text-xs font-semibold text-[#475569]">
              Full Name *
            </label>
            <input
              id="seller-name"
              type="text"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="glass-input h-10 w-full px-3 text-sm"
              placeholder="Your name"
            />
            {errors.fullName ? (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.fullName}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="seller-mobile" className="mb-1 block text-xs font-semibold text-[#475569]">
              Mobile Number *
            </label>
            <input
              id="seller-mobile"
              type="tel"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              className="glass-input h-10 w-full px-3 text-sm tabular-nums"
              placeholder="+91 98XXXXXXXX"
            />
            {errors.mobile ? (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.mobile}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="seller-email" className="mb-1 block text-xs font-semibold text-[#475569]">
              Email Address *
            </label>
            <input
              id="seller-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="glass-input h-10 w-full px-3 text-sm"
              placeholder="you@example.com"
            />
            {errors.email ? (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.email}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="seller-msg" className="mb-1 block text-xs font-semibold text-[#475569]">
              Message *
            </label>
            <textarea
              id="seller-msg"
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="glass-input w-full px-3 py-2 text-sm"
            />
            {errors.message ? (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.message}</p>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="submit"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[10px] bg-[#16A34A] px-3 text-xs font-semibold text-white hover:bg-[#15803D] cursor-pointer"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Via WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={handleEmailEnquiry}
              className="btn-outline h-10 px-3 text-xs cursor-pointer"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Via Email</span>
            </button>
          </div>

          {submittedVia ? (
            <div className="flex items-start gap-2 rounded-[10px] bg-[#F0FDF4] p-3 text-xs text-[#166534] border border-[#BBF7D0]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <p>
                Ready to send via {submittedVia}. If your app did not open automatically, please use
                the direct Call or WhatsApp buttons above.
              </p>
            </div>
          ) : null}
        </form>
      ) : null}
    </div>
  );
}
