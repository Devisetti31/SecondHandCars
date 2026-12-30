import React, { useEffect, useRef, useState } from 'react';
import { CarFront } from 'lucide-react';

const HERO_VIDEO_URL = 'https://www.pexels.com/download/video/40049184/';

export default function HeroSedanVideo() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);

  // Trigger silent autoplay safely and pause when scrolled out of view.
  useEffect(() => {
    if (videoFailed || !containerRef.current || !videoRef.current) return undefined;
    const videoEl = videoRef.current;

    const tryPlay = () => {
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Ignore browser autoplay interruption
        });
      }
    };

    tryPlay();

    if (typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          tryPlay();
        } else {
          videoEl.pause();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [videoFailed]);

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Subtle circular glass platform accent beneath the showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 left-1/2 h-14 w-[84%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.22)_0%,rgba(96,165,250,0.08)_55%,transparent_78%)] blur-xl"
      />

      <div className="hero-car-stage relative mx-auto w-full max-w-[780px] rounded-[20px] border border-white/80 bg-white/55 p-2 shadow-[0_24px_56px_-14px_rgba(18,59,112,0.22)] backdrop-blur-md">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[14px] bg-[#EEF3F9]">
          {videoFailed ? (
            <div
              className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#E2E8F0] via-[#F1F5F9] to-[#CBD5E1] text-[#123B70]"
              role="img"
              aria-label="Vehicle showcase video unavailable"
            >
              <CarFront className="h-12 w-12 text-[#64748B] stroke-[1.5]" />
              <span className="mt-2 text-xs font-medium text-[#475569]">
                Video showcase unavailable
              </span>
            </div>
          ) : (
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label="Animated luxury car showcase video"
              onError={() => setVideoFailed(true)}
              className="h-full w-full object-contain object-center select-none"
            >
              <source
                src={HERO_VIDEO_URL}
                type="video/mp4"
                onError={() => setVideoFailed(true)}
              />
            </video>
          )}
        </div>
      </div>
    </div>
  );
}
