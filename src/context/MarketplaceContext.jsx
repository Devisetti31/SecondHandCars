import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import carsData from '../data/cars.json';
import brandsData from '../data/brands.json';
import { useWishlist } from '../hooks/useWishlist';
import { useCompare } from '../hooks/useCompare';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { useCart } from '../hooks/useCart';
import { useSellListings } from '../hooks/useSellListings';
import { useTestDriveRequests } from '../hooks/useTestDriveRequests';

const MarketplaceContext = createContext(null);

export function MarketplaceProvider({ children }) {
  const wishlist = useWishlist();
  const compare = useCompare();
  const recent = useRecentlyViewed();
  const cart = useCart();
  const sell = useSellListings();
  const testDrive = useTestDriveRequests();
  const [cartOpen, setCartOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, tone = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const carsById = useMemo(() => {
    const map = {};
    carsData.forEach((car) => {
      map[car.id] = car;
    });
    return map;
  }, []);

  const wishlistCars = useMemo(
    () => wishlist.wishlistIds.map((id) => carsById[id]).filter(Boolean),
    [wishlist.wishlistIds, carsById]
  );

  const compareCars = useMemo(
    () => compare.compareIds.map((id) => carsById[id]).filter(Boolean),
    [compare.compareIds, carsById]
  );

  const recentCars = useMemo(
    () => recent.recentIds.map((id) => carsById[id]).filter(Boolean),
    [recent.recentIds, carsById]
  );

  const cartCars = useMemo(
    () => cart.cartIds.map((id) => carsById[id]).filter(Boolean),
    [cart.cartIds, carsById]
  );

  const cartTotal = useMemo(
    () => cartCars.reduce((sum, car) => sum + (car.price || 0), 0),
    [cartCars]
  );

  const handleToggleWishlist = useCallback(
    (car) => {
      const wasSaved = wishlist.isInWishlist(car.id);
      wishlist.toggleWishlist(car.id);
      showToast(
        wasSaved
          ? `Removed ${car.brand} ${car.model} from wishlist`
          : `Saved ${car.brand} ${car.model} to wishlist`,
        wasSaved ? 'info' : 'success'
      );
    },
    [wishlist, showToast]
  );

  const handleToggleCompare = useCallback(
    (car) => {
      const isSelected = compare.isInCompare(car.id);
      if (isSelected) {
        compare.removeFromCompare(car.id);
        showToast(`Removed ${car.brand} ${car.model} from comparison`, 'info');
        return;
      }
      if (compare.compareCount >= compare.maxCompare) {
        showToast(`You can compare up to ${compare.maxCompare} cars at once`, 'warning');
        return;
      }
      compare.addToCompare(car.id);
      showToast(`Added ${car.brand} ${car.model} to comparison`, 'success');
    },
    [compare, showToast]
  );

  const handleToggleCart = useCallback(
    (car) => {
      const inCart = cart.isInCart(car.id);
      cart.toggleCart(car.id);
      showToast(
        inCart
          ? `Removed ${car.brand} ${car.model} from cart`
          : `Added ${car.brand} ${car.model} to cart`,
        inCart ? 'info' : 'success'
      );
    },
    [cart, showToast]
  );

  const value = useMemo(
    () => ({
      cars: carsData,
      brands: brandsData,
      carsById,
      ...wishlist,
      wishlistCars,
      ...compare,
      compareCars,
      ...recent,
      recentCars,
      ...cart,
      cartCars,
      cartTotal,
      ...sell,
      ...testDrive,
      cartOpen,
      openCart,
      closeCart,
      toasts,
      showToast,
      dismissToast,
      handleToggleWishlist,
      handleToggleCompare,
      handleToggleCart,
    }),
    [
      carsById,
      wishlist,
      wishlistCars,
      compare,
      compareCars,
      recent,
      recentCars,
      cart,
      cartCars,
      cartTotal,
      sell,
      testDrive,
      cartOpen,
      openCart,
      closeCart,
      toasts,
      showToast,
      dismissToast,
      handleToggleWishlist,
      handleToggleCompare,
      handleToggleCart,
    ]
  );

  return (
    <MarketplaceContext.Provider value={value}>
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) {
    throw new Error('useMarketplace must be used inside MarketplaceProvider');
  }
  return ctx;
}
