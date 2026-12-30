import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import CarImage from './CarImage';

const VIEW_LABELS = ['Exterior View', 'Gallery View', 'Alternate Angle'];

export default function CarGallery({ images = [], title = 'Vehicle' }) {
  const safeImages = images.length > 0 ? images : [''];
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
  }, [title]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? safeImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === safeImages.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="glass-card p-3 sm:p-4">
      {/* Main Preview */}
      <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#E2E8F0]">
        <CarImage
          src={safeImages[activeIndex]}
          alt={`${title} - ${VIEW_LABELS[activeIndex] || `View ${activeIndex + 1}`}`}
          label={title}
          priority
          sizes="(max-width: 1023px) 100vw, 800px"
          className="h-full w-full object-cover transition-transform duration-300"
        />

        {safeImages.length > 1 ? (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/85 backdrop-blur-md text-[#123B70] shadow-md transition hover:bg-white cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/85 backdrop-blur-md text-[#123B70] shadow-md transition hover:bg-white cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        ) : null}

        <div className="absolute bottom-3 left-3 rounded-lg bg-[#123B70]/75 backdrop-blur-md px-3 py-1 text-xs font-medium text-white tabular-nums">
          {VIEW_LABELS[activeIndex] || `Photo ${activeIndex + 1}`} · {activeIndex + 1} / {safeImages.length}
        </div>

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Open fullscreen image viewer"
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-[#123B70]/75 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-white transition hover:bg-[#123B70]/95 cursor-pointer"
        >
          <Maximize2 className="h-3.5 w-3.5" />
          <span>Fullscreen</span>
        </button>
      </div>

      {/* Thumbnails */}
      {safeImages.length > 1 ? (
        <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
          {safeImages.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View image ${idx + 1}: ${VIEW_LABELS[idx] || 'Photo'}`}
              className={`relative aspect-[4/3] overflow-hidden rounded-[10px] border-2 transition-all cursor-pointer ${
                idx === activeIndex
                  ? 'border-[#2563EB] shadow-[0_0_0_3px_rgba(37,99,235,0.2)]'
                  : 'border-white/70 opacity-75 hover:opacity-100 hover:border-[#94A3B8]'
              }`}
            >
              <CarImage
                src={src}
                alt={`${title} thumbnail ${idx + 1}`}
                sizes="180px"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}

      {/* Fullscreen Lightbox */}
      {lightboxOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/92 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} fullscreen gallery`}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen gallery"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>

          {safeImages.length > 1 ? (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous fullscreen image"
                className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next fullscreen image"
                className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          ) : null}

          <div className="max-h-[85vh] w-full max-w-5xl">
            <CarImage
              src={safeImages[activeIndex]}
              alt={`${title} fullscreen ${activeIndex + 1}`}
              label={title}
              sizes="90vw"
              className="mx-auto max-h-[80vh] w-auto rounded-xl object-contain shadow-2xl"
            />
            <p className="mt-3 text-center text-sm text-slate-200 tabular-nums">
              {title} · {VIEW_LABELS[activeIndex] || `Photo ${activeIndex + 1}`} ({activeIndex + 1} / {safeImages.length})
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
