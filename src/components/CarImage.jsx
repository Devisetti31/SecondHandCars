import React, { useEffect, useState } from 'react';
import { Car } from 'lucide-react';

import interior480 from '../assets/images/car_interior_cockpit_1798613007333-480w.webp';
import interior800 from '../assets/images/car_interior_cockpit_1798613007333-800w.webp';
import interior1200 from '../assets/images/car_interior_cockpit_1798613007333-1200w.webp';

import showroom640 from '../assets/images/hero_automotive_showroom_1798613005595-640w.webp';
import showroom1280 from '../assets/images/hero_automotive_showroom_1798613005595-1280w.webp';

import heroSedan640 from '../assets/images/hero_pearl_white_sedan_3d_1798614755630-640w.webp';
import heroSedan1280 from '../assets/images/hero_pearl_white_sedan_3d_1798614755630-1280w.webp';

const LOCAL_STATIC_META = {
  '/src/assets/images/car_interior_cockpit_1798613007333.jpg': {
    srcSet: `${interior480} 480w, ${interior800} 800w, ${interior1200} 1200w`,
    width: 1200,
    height: 896,
  },
  '/src/assets/images/hero_automotive_showroom_1798613005595.jpg': {
    srcSet: `${showroom640} 640w, ${showroom1280} 1280w`,
    width: 1280,
    height: 714,
  },
  '/src/assets/images/hero_pearl_white_sedan_3d_1798614755630.jpg': {
    srcSet: `${heroSedan640} 640w, ${heroSedan1280} 1280w`,
    width: 1280,
    height: 714,
  },
};

function getWebpSrcSet(src) {
  if (LOCAL_STATIC_META[src]) {
    return LOCAL_STATIC_META[src];
  }
  if (typeof src === 'string' && src.startsWith('/images/cars/') && src.endsWith('.jpg')) {
    const base = src.slice(0, -4);
    return {
      srcSet: `${base}-480w.webp 480w, ${base}-800w.webp 800w`,
      width: 1200,
      height: 800,
    };
  }
  return null;
}

export default function CarImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  label = '',
  priority = false,
  sizes = '(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw',
  width,
  height,
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E2E8F0] via-[#F1F5F9] to-[#CBD5E1] text-[#123B70] ${containerClassName} ${className}`}
        role="img"
        aria-label={alt || label || 'Vehicle image'}
      >
        <Car className="h-10 w-10 text-[#64748B] stroke-[1.5]" />
        {label ? (
          <span className="mt-2 px-3 text-center text-xs font-medium text-[#475569]">
            {label}
          </span>
        ) : null}
      </div>
    );
  }

  const meta = getWebpSrcSet(src);
  const imgProps = {
    src,
    alt,
    loading: priority ? 'eager' : 'lazy',
    decoding: priority ? 'sync' : 'async',
    fetchPriority: priority ? 'high' : 'auto',
    width: width ?? meta?.width,
    height: height ?? meta?.height,
    referrerPolicy: 'no-referrer',
    onError: () => setFailed(true),
    className,
  };

  if (meta) {
    return (
      <picture className="contents">
        <source type="image/webp" srcSet={meta.srcSet} sizes={sizes} />
        <img {...imgProps} />
      </picture>
    );
  }

  return <img {...imgProps} />;
}
