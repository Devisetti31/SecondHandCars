import React, { useState, useRef } from 'react';
import { CheckCircle2, Edit3, Trash2, MapPin, CarFront, Clock } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import Breadcrumb from '../components/Breadcrumb';
import SellCarForm from '../components/SellCar/SellCarForm';
import { formatPrice, formatKilometers } from '../utils/formatPrice';

export default function SellCarPage() {
  const {
    sellListings,
    addSellListing,
    updateSellListing,
    deleteSellListing,
    showToast,
  } = useMarketplace();

  const [editingListing, setEditingListing] = useState(null);
  const [lastSubmitted, setLastSubmitted] = useState(null);
  const formTopRef = useRef(null);

  const handleSubmit = (data) => {
    if (editingListing) {
      updateSellListing(editingListing.id, data);
      showToast(`Updated draft listing ${editingListing.reference}.`, 'success');
      setLastSubmitted({
        reference: editingListing.reference,
        title: `${data.year} ${data.brand} ${data.model}`,
        action: 'updated',
      });
      setEditingListing(null);
    } else {
      const created = addSellListing(data);
      showToast(`Draft saved with reference ${created.reference}.`, 'success');
      setLastSubmitted({
        reference: created.reference,
        title: `${created.year} ${created.brand} ${created.model}`,
        action: 'submitted',
      });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEdit = (listing) => {
    setEditingListing(listing);
    setLastSubmitted(null);
    formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDelete = (listing) => {
    if (editingListing?.id === listing.id) {
      setEditingListing(null);
    }
    deleteSellListing(listing.id);
    showToast(`Deleted draft listing ${listing.reference}.`, 'info');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Sell Your Car' }]} />

      <div className="glass-card p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-[#123B70]">
              Sell Your Car
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-[#64748B]">
              Enter your vehicle specifications, upload required angle photos, and save a draft
              listing locally. All submissions stay in your browser as demo drafts pending review.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FCD34D] bg-[#FEF3C7]/90 px-3.5 py-1.5 text-xs font-semibold text-[#92400E]">
            <Clock className="h-3.5 w-3.5" />
            <span>Demo Local Storage Mode</span>
          </span>
        </div>
      </div>

      {/* Submission Confirmation Banner */}
      {lastSubmitted ? (
        <div
          role="status"
          className="mt-6 flex flex-wrap items-start gap-3 rounded-[16px] border border-[#86EFAC] bg-[#F0FDF4] p-5 text-sm text-[#14532D] shadow-sm"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
          <div className="flex-1">
            <p className="font-display text-base font-bold text-[#14532D]">
              Listing {lastSubmitted.action === 'updated' ? 'Updated' : 'Submitted'} — Pending Review
              (Demo Submission)
            </p>
            <p className="mt-1 text-sm">
              <strong>{lastSubmitted.title}</strong> has been saved locally in your browser with
              reference <strong className="tabular-nums">{lastSubmitted.reference}</strong>. It is
              not publicly published or verified.
            </p>
          </div>
        </div>
      ) : null}

      <div ref={formTopRef} className="mt-6 scroll-mt-20">
        <SellCarForm
          editingListing={editingListing}
          onSubmit={handleSubmit}
          onCancelEdit={() => setEditingListing(null)}
        />
      </div>

      {/* My Submitted Cars */}
      <section id="my-submitted-cars" className="mt-14 scroll-mt-20">
        <div className="border-b border-[#CBD5E1]/70 pb-4">
          <h2 className="font-display text-2xl font-bold text-[#123B70]">
            My Submitted Cars{' '}
            <span className="text-base font-semibold text-[#64748B] tabular-nums">
              ({sellListings.length})
            </span>
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Locally saved draft submissions stored only in this browser.
          </p>
        </div>

        {sellListings.length === 0 ? (
          <div className="glass-card mt-6 flex flex-col items-center justify-center px-6 py-14 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
              <CarFront className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-base font-semibold text-[#123B70]">
              No draft submissions yet
            </h3>
            <p className="mt-1 max-w-md text-sm text-[#64748B]">
              Fill out the form above to save a demo listing draft. You can edit or remove it here
              anytime.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {sellListings.map((item) => {
              const thumb = item.photos?.find((p) => p.previewUrl)?.previewUrl;
              return (
                <article key={item.id} className="glass-card flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E2E8F0]">
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={`${item.year} ${item.brand} ${item.model}`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center text-[#64748B]">
                        <CarFront className="h-10 w-10 stroke-[1.5]" />
                        <span className="mt-1 text-xs">{item.photos?.length || 0} photo(s) attached</span>
                      </div>
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-[#FEF3C7]/95 px-2.5 py-1 text-[10px] font-semibold text-[#92400E] shadow-sm">
                      Pending Review · Demo
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-semibold text-[#2563EB] tabular-nums">
                      Ref: {item.reference}
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-[#123B70]">
                      {item.year} {item.brand} {item.model}
                    </h3>
                    <p className="mt-1 text-xs text-[#475569] tabular-nums">
                      {formatKilometers(item.kilometers)} · {item.fuelType} · {item.transmission} ·{' '}
                      {item.owners}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#64748B]">
                      <MapPin className="h-3 w-3 text-[#94A3B8]" />
                      {item.location}
                    </p>
                    <p className="mt-2 line-clamp-2 text-xs text-[#64748B]">{item.description}</p>

                    <div className="mt-auto pt-4">
                      <div className="flex items-baseline justify-between border-t border-[#CBD5E1]/60 pt-3">
                        <span className="font-display text-lg font-bold text-[#123B70] tabular-nums">
                          {formatPrice(item.expectedPrice)}
                        </span>
                        <span className="text-[11px] text-[#64748B]">
                          {item.photos?.length || 0} photo(s)
                        </span>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(item)}
                          className="btn-secondary h-9 px-3 text-xs cursor-pointer"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          <span>Edit Draft</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          className="btn-danger h-9 px-3 text-xs cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
