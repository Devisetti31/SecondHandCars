import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'carMarketplace_sellListings';

function readSellListings() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function generateSellReference() {
  const num = Math.floor(100000 + Math.random() * 900000);
  const tail = Date.now().toString(36).slice(-3).toUpperCase();
  return `DN-SELL-${tail}${num}`;
}

export function useSellListings() {
  const [sellListings, setSellListings] = useState(readSellListings);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sellListings));
    } catch {
      // If storage quota is exceeded (e.g., many thumbnails), retry storing without inline thumbnails
      try {
        const stripped = sellListings.map((item) => ({
          ...item,
          photos: (item.photos || []).map(({ name, size, view, id }) => ({
            id,
            name,
            size,
            view,
            previewUrl: '',
          })),
        }));
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stripped));
      } catch {
        // Ignore storage quota errors in restricted browsing modes
      }
    }
  }, [sellListings]);

  const addSellListing = useCallback((listingData) => {
    const now = new Date().toISOString();
    const newItem = {
      ...listingData,
      id: `sell-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      reference: generateSellReference(),
      status: 'Pending Review (Demo Submission)',
      createdAt: now,
      updatedAt: now,
    };
    setSellListings((prev) => [newItem, ...prev]);
    return newItem;
  }, []);

  const updateSellListing = useCallback((id, updatedData) => {
    let updatedItem = null;
    setSellListings((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        updatedItem = {
          ...item,
          ...updatedData,
          id: item.id,
          reference: item.reference,
          status: 'Pending Review (Demo Submission)',
          createdAt: item.createdAt,
          updatedAt: new Date().toISOString(),
        };
        return updatedItem;
      })
    );
    return updatedItem;
  }, []);

  const deleteSellListing = useCallback((id) => {
    setSellListings((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return {
    sellListings,
    sellListingsCount: sellListings.length,
    addSellListing,
    updateSellListing,
    deleteSellListing,
  };
}
