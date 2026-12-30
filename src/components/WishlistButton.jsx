import React from 'react';
import { Heart } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';

export default function WishlistButton({ car, variant = 'icon', className = '' }) {
  const { isInWishlist, handleToggleWishlist } = useMarketplace();
  const saved = isInWishlist(car.id);

  const onClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleToggleWishlist(car);
  };

  if (variant === 'button') {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={saved}
        className={`inline-flex items-center justify-center gap-2 rounded-[10px] border px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          saved
            ? 'border-[#123B70] bg-[#123B70] text-white hover:bg-[#0F2E59]'
            : 'border-[#CBD5E1] bg-white/80 text-[#123B70] hover:border-[#2563EB] hover:bg-white'
        } ${className}`}
      >
        <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
        <span>{saved ? 'Saved' : 'Save'}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={saved ? `Remove ${car.brand} ${car.model} from wishlist` : `Save ${car.brand} ${car.model} to wishlist`}
      aria-pressed={saved}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/88 backdrop-blur-md text-[#123B70] shadow-md transition-transform hover:scale-105 cursor-pointer ${
        saved ? 'text-[#DC2626]' : 'hover:text-[#2563EB]'
      } ${className}`}
    >
      <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
    </button>
  );
}
