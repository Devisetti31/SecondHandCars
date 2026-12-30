import React, { useEffect, useState } from 'react';
import { Send, Save, X } from 'lucide-react';
import CarImageUpload, { REQUIRED_PHOTO_VIEWS } from './CarImageUpload';

const FUEL_OPTIONS = ['Petrol', 'Diesel', 'CNG', 'Electric', 'Hybrid'];
const TRANSMISSION_OPTIONS = ['Manual', 'Automatic', 'AMT', 'CVT', 'DCT'];
const OWNER_OPTIONS = ['1st Owner', '2nd Owner', '3rd Owner', '4th+ Owner'];
const CONTACT_METHODS = ['Phone Call', 'WhatsApp', 'Email'];

const EMPTY_FORM = {
  brand: '',
  model: '',
  year: '',
  fuelType: 'Petrol',
  transmission: 'Manual',
  kilometers: '',
  owners: '1st Owner',
  location: '',
  expectedPrice: '',
  description: '',
  sellerName: '',
  mobile: '',
  email: '',
  contactMethod: 'Phone Call',
  photos: [],
};

export default function SellCarForm({ editingListing = null, onSubmit, onCancelEdit }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingListing) {
      setForm({
        brand: editingListing.brand || '',
        model: editingListing.model || '',
        year: editingListing.year || '',
        fuelType: editingListing.fuelType || 'Petrol',
        transmission: editingListing.transmission || 'Manual',
        kilometers: editingListing.kilometers ?? '',
        owners: editingListing.owners || '1st Owner',
        location: editingListing.location || '',
        expectedPrice: editingListing.expectedPrice ?? '',
        description: editingListing.description || '',
        sellerName: editingListing.sellerName || '',
        mobile: editingListing.mobile || '',
        email: editingListing.email || '',
        contactMethod: editingListing.contactMethod || 'Phone Call',
        photos: Array.isArray(editingListing.photos) ? editingListing.photos : [],
      });
      setErrors({});
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editingListing]);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    const currentYear = new Date().getFullYear();

    if (!form.brand.trim()) next.brand = 'Please enter the car brand.';
    if (!form.model.trim()) next.model = 'Please enter the car model.';
    const yr = Number(form.year);
    if (!form.year || Number.isNaN(yr) || yr < 1990 || yr > currentYear + 1) {
      next.year = `Enter a valid year (1990–${currentYear}).`;
    }
    const km = Number(form.kilometers);
    if (form.kilometers === '' || Number.isNaN(km) || km < 0 || km > 500000) {
      next.kilometers = 'Enter valid kilometres driven.';
    }
    if (!form.location.trim()) next.location = 'Please enter registration city / state.';
    const price = Number(form.expectedPrice);
    if (!form.expectedPrice || Number.isNaN(price) || price < 25000) {
      next.expectedPrice = 'Enter a realistic expected price (₹25,000+).';
    }
    if (!form.description.trim() || form.description.trim().length < 20) {
      next.description = 'Add a short description (at least 20 characters).';
    }

    const missingViews = REQUIRED_PHOTO_VIEWS.filter(
      (v) => !form.photos.some((p) => p.view === v.key)
    );
    if (missingViews.length > 0 && !editingListing) {
      next.photos = `Please upload required views: ${missingViews.map((v) => v.label).join(', ')}.`;
    }

    if (!form.sellerName.trim()) next.sellerName = 'Please enter your name.';
    const cleanPhone = form.mobile.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      next.mobile = 'Enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Strip ephemeral blob URLs before passing to LocalStorage persistence
    const persistedPhotos = form.photos.map(({ id, view, viewLabel, name, size, previewUrl }) => ({
      id,
      view,
      viewLabel,
      name,
      size,
      previewUrl: previewUrl || '',
    }));

    onSubmit({
      brand: form.brand.trim(),
      model: form.model.trim(),
      year: Number(form.year),
      fuelType: form.fuelType,
      transmission: form.transmission,
      kilometers: Number(form.kilometers),
      owners: form.owners,
      location: form.location.trim(),
      expectedPrice: Number(form.expectedPrice),
      description: form.description.trim(),
      sellerName: form.sellerName.trim(),
      mobile: form.mobile.replace(/\D/g, ''),
      email: form.email.trim(),
      contactMethod: form.contactMethod,
      photos: persistedPhotos,
    });

    if (!editingListing) {
      setForm(EMPTY_FORM);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="glass-card space-y-8 p-6 sm:p-8">
      {editingListing ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-sm text-[#123B70]">
          <span>
            Editing draft listing{' '}
            <strong className="tabular-nums">{editingListing.reference}</strong>
          </span>
          <button
            type="button"
            onClick={onCancelEdit}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
            <span>Cancel Edit</span>
          </button>
        </div>
      ) : null}

      {/* Vehicle Information */}
      <section>
        <h2 className="font-display text-lg font-bold text-[#123B70] border-b border-[#CBD5E1]/70 pb-3">
          Vehicle Information
        </h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="sell-brand" className="block text-xs font-semibold text-[#475569]">
              Car Brand *
            </label>
            <input
              id="sell-brand"
              type="text"
              value={form.brand}
              onChange={(e) => setField('brand', e.target.value)}
              placeholder="e.g., Hyundai"
              className="glass-input mt-1.5 h-10 w-full px-3 text-sm"
            />
            {errors.brand ? <p className="mt-1 text-xs text-[#DC2626]">{errors.brand}</p> : null}
          </div>

          <div>
            <label htmlFor="sell-model" className="block text-xs font-semibold text-[#475569]">
              Car Model *
            </label>
            <input
              id="sell-model"
              type="text"
              value={form.model}
              onChange={(e) => setField('model', e.target.value)}
              placeholder="e.g., Creta SX"
              className="glass-input mt-1.5 h-10 w-full px-3 text-sm"
            />
            {errors.model ? <p className="mt-1 text-xs text-[#DC2626]">{errors.model}</p> : null}
          </div>

          <div>
            <label htmlFor="sell-year" className="block text-xs font-semibold text-[#475569]">
              Manufacturing Year *
            </label>
            <input
              id="sell-year"
              type="number"
              min={1990}
              max={new Date().getFullYear()}
              value={form.year}
              onChange={(e) => setField('year', e.target.value)}
              placeholder="e.g., 2021"
              className="glass-input mt-1.5 h-10 w-full px-3 text-sm tabular-nums"
            />
            {errors.year ? <p className="mt-1 text-xs text-[#DC2626]">{errors.year}</p> : null}
          </div>

          <div>
            <label htmlFor="sell-fuel" className="block text-xs font-semibold text-[#475569]">
              Fuel Type *
            </label>
            <select
              id="sell-fuel"
              value={form.fuelType}
              onChange={(e) => setField('fuelType', e.target.value)}
              className="glass-input mt-1.5 h-10 w-full px-3 text-sm"
            >
              {FUEL_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sell-trans" className="block text-xs font-semibold text-[#475569]">
              Transmission Type *
            </label>
            <select
              id="sell-trans"
              value={form.transmission}
              onChange={(e) => setField('transmission', e.target.value)}
              className="glass-input mt-1.5 h-10 w-full px-3 text-sm"
            >
              {TRANSMISSION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sell-km" className="block text-xs font-semibold text-[#475569]">
              Kilometres Driven *
            </label>
            <input
              id="sell-km"
              type="number"
              min={0}
              value={form.kilometers}
              onChange={(e) => setField('kilometers', e.target.value)}
              placeholder="e.g., 32000"
              className="glass-input mt-1.5 h-10 w-full px-3 text-sm tabular-nums"
            />
            {errors.kilometers ? (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.kilometers}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="sell-owners" className="block text-xs font-semibold text-[#475569]">
              Previous Owners *
            </label>
            <select
              id="sell-owners"
              value={form.owners}
              onChange={(e) => setField('owners', e.target.value)}
              className="glass-input mt-1.5 h-10 w-full px-3 text-sm"
            >
              {OWNER_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sell-location" className="block text-xs font-semibold text-[#475569]">
              Registration Location *
            </label>
            <input
              id="sell-location"
              type="text"
              value={form.location}
              onChange={(e) => setField('location', e.target.value)}
              placeholder="e.g., Hyderabad, TS09"
              className="glass-input mt-1.5 h-10 w-full px-3 text-sm"
            />
            {errors.location ? (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.location}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="sell-price" className="block text-xs font-semibold text-[#475569]">
              Expected Selling Price (₹) *
            </label>
            <input
              id="sell-price"
              type="number"
              min={25000}
              step={5000}
              value={form.expectedPrice}
              onChange={(e) => setField('expectedPrice', e.target.value)}
              placeholder="e.g., 850000"
              className="glass-input mt-1.5 h-10 w-full px-3 text-sm tabular-nums"
            />
            {errors.expectedPrice ? (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.expectedPrice}</p>
            ) : null}
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="sell-desc" className="block text-xs font-semibold text-[#475569]">
            Car Description *
          </label>
          <textarea
            id="sell-desc"
            rows={4}
            value={form.description}
            onChange={(e) => setField('description', e.target.value)}
            placeholder="Describe service history, condition, tyre age, insurance validity, and accessories..."
            className="glass-input mt-1.5 w-full px-3.5 py-2.5 text-sm"
          />
          {errors.description ? (
            <p className="mt-1 text-xs text-[#DC2626]">{errors.description}</p>
          ) : null}
        </div>
      </section>

      {/* Photo Uploads */}
      <section className="border-t border-[#CBD5E1]/70 pt-6">
        <CarImageUpload
          photos={form.photos}
          onChange={(nextPhotos) => setField('photos', nextPhotos)}
          error={errors.photos}
        />
      </section>

      {/* Contact Information */}
      <section className="border-t border-[#CBD5E1]/70 pt-6">
        <h2 className="font-display text-lg font-bold text-[#123B70]">Contact Information</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="sell-name" className="block text-xs font-semibold text-[#475569]">
              Seller Name *
            </label>
            <input
              id="sell-name"
              type="text"
              value={form.sellerName}
              onChange={(e) => setField('sellerName', e.target.value)}
              placeholder="Your full name"
              className="glass-input mt-1.5 h-10 w-full px-3 text-sm"
            />
            {errors.sellerName ? (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.sellerName}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="sell-mobile" className="block text-xs font-semibold text-[#475569]">
              Mobile Number *
            </label>
            <input
              id="sell-mobile"
              type="tel"
              value={form.mobile}
              onChange={(e) => setField('mobile', e.target.value)}
              placeholder="10-digit mobile number"
              className="glass-input mt-1.5 h-10 w-full px-3 text-sm tabular-nums"
            />
            {errors.mobile ? <p className="mt-1 text-xs text-[#DC2626]">{errors.mobile}</p> : null}
          </div>

          <div>
            <label htmlFor="sell-email" className="block text-xs font-semibold text-[#475569]">
              Email Address *
            </label>
            <input
              id="sell-email"
              type="email"
              value={form.email}
              onChange={(e) => setField('email', e.target.value)}
              placeholder="you@example.com"
              className="glass-input mt-1.5 h-10 w-full px-3 text-sm"
            />
            {errors.email ? <p className="mt-1 text-xs text-[#DC2626]">{errors.email}</p> : null}
          </div>

          <div>
            <label htmlFor="sell-contact-method" className="block text-xs font-semibold text-[#475569]">
              Preferred Contact Method
            </label>
            <select
              id="sell-contact-method"
              value={form.contactMethod}
              onChange={(e) => setField('contactMethod', e.target.value)}
              className="glass-input mt-1.5 h-10 w-full px-3 text-sm"
            >
              {CONTACT_METHODS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#CBD5E1]/70 pt-6">
        <p className="max-w-lg text-xs text-[#64748B]">
          Demo Notice: Submissions are saved locally in your browser’s LocalStorage as draft
          listings pending review. Nothing is publicly published or sent to a server.
        </p>
        <div className="flex items-center gap-3">
          {editingListing ? (
            <button
              type="button"
              onClick={onCancelEdit}
              className="btn-secondary h-11 px-5 text-sm cursor-pointer"
            >
              Cancel
            </button>
          ) : null}
          <button type="submit" className="btn-primary h-11 px-6 text-sm cursor-pointer">
            {editingListing ? <Save className="h-4 w-4" /> : <Send className="h-4 w-4" />}
            <span>{editingListing ? 'Update Draft Listing' : 'Submit Car Details'}</span>
          </button>
        </div>
      </div>
    </form>
  );
}
