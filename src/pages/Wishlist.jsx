import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import Breadcrumb from '../components/Breadcrumb';
import CarGrid from '../components/CarGrid';

export default function Wishlist() {
  const { wishlistCars, wishlistCount, clearWishlist, showToast } = useMarketplace();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Wishlist' }]} />

      <div className="glass-card flex flex-wrap items-end justify-between gap-4 p-6">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#123B70]">
            Your Wishlist
          </h1>
          <p className="mt-1 text-sm text-[#64748B] tabular-nums">
            {wishlistCount} saved {wishlistCount === 1 ? 'vehicle' : 'vehicles'} stored in your
            browser’s LocalStorage.
          </p>
        </div>

        {wishlistCount > 0 ? (
          <button
            type="button"
            onClick={() => {
              clearWishlist();
              showToast('Cleared your wishlist.', 'info');
            }}
            className="btn-danger h-10 px-4 text-sm cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
            <span>Clear Wishlist</span>
          </button>
        ) : null}
      </div>

      <div className="mt-8">
        {wishlistCars.length === 0 ? (
          <div className="glass-card flex flex-col items-center justify-center px-6 py-20 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FEF2F2] text-[#DC2626]">
              <Heart className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-lg font-semibold text-[#123B70]">
              Your wishlist is empty
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-[#64748B]">
              Tap the heart icon on any vehicle card to save it here for quick access, comparison, or
              seller enquiries.
            </p>
            <Link to="/buy-cars" className="btn-primary mt-5 h-11 px-6 text-sm">
              Explore Pre-Owned Cars
            </Link>
          </div>
        ) : (
          <CarGrid cars={wishlistCars} columns={3} />
        )}
      </div>
    </div>
  );
}
