import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'automarket_cart_v1';

function readCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useCart() {
  const [cartIds, setCartIds] = useState(readCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartIds]);

  const isInCart = useCallback((carId) => cartIds.includes(carId), [cartIds]);

  const addToCart = useCallback((carId) => {
    setCartIds((prev) => (prev.includes(carId) ? prev : [carId, ...prev]));
  }, []);

  const removeFromCart = useCallback((carId) => {
    setCartIds((prev) => prev.filter((id) => id !== carId));
  }, []);

  const toggleCart = useCallback((carId) => {
    let added = false;
    setCartIds((prev) => {
      if (prev.includes(carId)) {
        added = false;
        return prev.filter((id) => id !== carId);
      }
      added = true;
      return [carId, ...prev];
    });
    return added;
  }, []);

  const clearCart = useCallback(() => {
    setCartIds([]);
  }, []);

  return {
    cartIds,
    cartCount: cartIds.length,
    isInCart,
    addToCart,
    removeFromCart,
    toggleCart,
    clearCart,
  };
}
