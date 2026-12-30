import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Rotate3d,
  Play,
  Pause,
  Info,
  Loader2,
} from 'lucide-react';
import CarGallery from '../CarGallery';

export default function Car360Viewer({ car, frames = null }) {
  const sequence = Array.isArray(frames)
    ? frames
    : Array.isArray(car?.viewer360Frames)
      ? car.viewer360Frames
      : [];

  const has360Sequence = sequence.length >= 2;
  const title = car ? `${car.year} ${car.brand} ${car.model} ${car.variant}` : 'Vehicle';

  const [activeFrame, setActiveFrame] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [failed, setFailed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const dragStartXRef = useRef(0);
  const dragStartFrameRef = useRef(0);

  // Reset when vehicle changes
  useEffect(() => {
    setActiveFrame(0);
    setLoadedCount(0);
    setFailed(false);
    setAutoRotate(false);
  }, [car?.id, sequence.length]);

  // Preload sequence frames when available
  useEffect(() => {
    if (!has360Sequence) return undefined;
    let cancelled = false;
    let count = 0;

    sequence.forEach((src) => {
      const img = new Image();
      img.onload = () => {
        if (cancelled) return;
        count += 1;
        setLoadedCount(count);
      };
      img.onerror = () => {
        if (cancelled) return;
        count += 1;
        setLoadedCount(count);
      };
      img.src = src;
    });

    return () => {
      cancelled = true;
    };
  }, [has360Sequence, sequence]);

  const stepFrame = useCallback(
    (delta) => {
      if (!sequence.length) return;
      setActiveFrame((prev) => (prev + delta + sequence.length) % sequence.length);
    },
    [sequence.length]
  );

  // Optional auto-rotate
  useEffect(() => {
    if (!autoRotate || !has360Sequence || isDragging) return undefined;
    const id = window.setInterval(() => {
      stepFrame(1);
    }, 180);
    return () => window.clearInterval(id);
  }, [autoRotate, has360Sequence, isDragging, stepFrame]);

  // Keyboard support in fullscreen
  useEffect(() => {
    if (!fullscreen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setFullscreen(false);
      if (e.key === 'ArrowLeft') stepFrame(-1);
      if (e.key === 'ArrowRight') stepFrame(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreen, stepFrame]);

  // Honest fallback: when a car has no genuine multi-frame 360° sequence, render its normal gallery
  if (!has360Sequence || failed) {
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-start gap-2.5 rounded-[12px] border border-[#BFDBFE] bg-[#EFF6FF]/90 px-4 py-3 text-xs text-[#123B70]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>360° rotation frames are not available for this demo vehicle.</strong> Rather
            than simulating rotation from a single photo, the car’s real multi-angle photo gallery
            is shown below.
          </p>
        </div>
        <CarGallery images={car?.images || []} title={title} />
      </div>
    );
  }

  const handlePointerDown = (clientX) => {
    setAutoRotate(false);
    setIsDragging(true);
    dragStartXRef.current = clientX;
    dragStartFrameRef.current = activeFrame;
  };

  const handlePointerMove = (clientX) => {
    if (!isDragging) return;
    const dx = clientX - dragStartXRef.current;
    const sensitivity = Math.max(12, Math.round(360 / Math.max(sequence.length, 6)));
    const frameDelta = Math.round(dx / sensitivity);
    if (frameDelta !== 0) {
      const next =
        ((dragStartFrameRef.current - frameDelta) % sequence.length + sequence.length) %
        sequence.length;
      setActiveFrame(next);
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const isLoading = loadedCount < Math.min(sequence.length, 2);

  const renderStage = (isModal = false) => (
    <div
      onMouseDown={(e) => handlePointerDown(e.clientX)}
      onMouseMove={(e) => handlePointerMove(e.clientX)}
      onMouseUp={handlePointerUp}
      onMouseLeave={handlePointerUp}
      onTouchStart={(e) => handlePointerDown(e.touches[0].clientX)}
      onTouchMove={(e) => handlePointerMove(e.touches[0].clientX)}
      onTouchEnd={handlePointerUp}
      role="region"
      aria-label={`${title} 360 degree viewer`}
      className={`relative select-none overflow-hidden rounded-[14px] bg-[radial-gradient(ellipse_at_center,#1E3A8A_0%,#123B70_58%,#0B1F3A_100%)] ${
        isModal ? 'h-[78vh] w-full max-w-5xl' : 'aspect-[16/10] w-full'
      } ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
    >
      <img
        src={sequence[activeFrame]}
        alt={`${title} 360° view frame ${activeFrame + 1}`}
        draggable={false}
        onError={() => setFailed(true)}
        className="h-full w-full object-contain object-center transition-opacity duration-150"
      />

      {isLoading ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B1F3A]/65 text-white backdrop-blur-xs">
          <Loader2 className="h-7 w-7 animate-spin text-[#60A5FA]" />
          <span className="mt-2 text-xs font-medium">Loading 360° frames...</span>
        </div>
      ) : null}

      {/* Top Glass Pill */}
      <div className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
        <Rotate3d className="h-3.5 w-3.5 text-[#60A5FA]" />
        <span>Drag to Rotate · 360° View</span>
      </div>

      {/* Left / Right Controls */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setAutoRotate(false);
          stepFrame(-1);
        }}
        aria-label="Rotate left"
        className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition hover:bg-white/30 cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setAutoRotate(false);
          stepFrame(1);
        }}
        aria-label="Rotate right"
        className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition hover:bg-white/30 cursor-pointer"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Bottom Controls */}
      <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-lg bg-[#0B1F3A]/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-md tabular-nums">
          Frame {activeFrame + 1} / {sequence.length}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setAutoRotate((prev) => !prev);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/30 cursor-pointer"
          >
            {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{autoRotate ? 'Pause' : 'Auto Rotate'}</span>
          </button>

          {!isModal ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFullscreen(true);
              }}
              aria-label="Open 360 degree fullscreen view"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/30 cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Fullscreen</span>
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );

  return (
    <div className="glass-card p-3 sm:p-4">
      {renderStage(false)}

      {fullscreen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/92 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} fullscreen 360 degree viewer`}
        >
          <button
            type="button"
            onClick={() => setFullscreen(false)}
            aria-label="Close fullscreen 360 view"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>
          {renderStage(true)}
        </div>
      ) : null}
    </div>
  );
}
