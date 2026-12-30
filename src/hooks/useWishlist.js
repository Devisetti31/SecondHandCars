import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'automarket_wishlist_v1';

function readWishlist() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useWishlist() {
  const [wishlistIds, setWishlistIds] = useState(readWishlist);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [wishlistIds]);

  const isInWishlist = useCallback(
    (carId) => wishlistIds.includes(carId),
    [wishlistIds]
  );

  const toggleWishlist = useCallback((carId) => {
    let added = false;
    setWishlistIds((prev) => {
      if (prev.includes(carId)) {
        added = false;
        return prev.filter((id) => id !== carId);
      }
      added = true;
      return [carId, ...prev];
    });
    return added;
  }, []);

  const removeFromWishlist = useCallback((carId) => {
    setWishlistIds((prev) => prev.filter((id) => id !== carId));
  }, []);

  const clearWishlist = useCallback(() => {
    setWishlistIds([]);
  }, []);

  return {
    wishlistIds,
    wishlistCount: wishlistIds.length,
    isInWishlist,
    toggleWishlist,
    removeFromWishlist,
    clearWishlist,
  };
}
