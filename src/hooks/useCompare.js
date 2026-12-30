import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'automarket_compare_v1';
export const MAX_COMPARE = 4;

function readCompare() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX_COMPARE) : [];
  } catch {
    return [];
  }
}

export function useCompare() {
  const [compareIds, setCompareIds] = useState(readCompare);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(compareIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [compareIds]);

  const isInCompare = useCallback(
    (carId) => compareIds.includes(carId),
    [compareIds]
  );

  const toggleCompare = useCallback((carId) => {
    let status = 'added';
    setCompareIds((prev) => {
      if (prev.includes(carId)) {
        status = 'removed';
        return prev.filter((id) => id !== carId);
      }
      if (prev.length >= MAX_COMPARE) {
        status = 'limit';
        return prev;
      }
      status = 'added';
      return [...prev, carId];
    });
    return status;
  }, []);

  const addToCompare = useCallback((carId) => {
    let status = 'added';
    setCompareIds((prev) => {
      if (prev.includes(carId)) {
        status = 'exists';
        return prev;
      }
      if (prev.length >= MAX_COMPARE) {
        status = 'limit';
        return prev;
      }
      status = 'added';
      return [...prev, carId];
    });
    return status;
  }, []);

  const removeFromCompare = useCallback((carId) => {
    setCompareIds((prev) => prev.filter((id) => id !== carId));
  }, []);

  const clearCompare = useCallback(() => {
    setCompareIds([]);
  }, []);

  return {
    compareIds,
    compareCount: compareIds.length,
    maxCompare: MAX_COMPARE,
    isInCompare,
    toggleCompare,
    addToCompare,
    removeFromCompare,
    clearCompare,
  };
}
