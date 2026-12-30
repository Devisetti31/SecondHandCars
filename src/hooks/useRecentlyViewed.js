import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'automarket_recent_v1';
const MAX_RECENT = 6;

function readRecent() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX_RECENT) : [];
  } catch {
    return [];
  }
}

export function useRecentlyViewed() {
  const [recentIds, setRecentIds] = useState(readRecent);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(recentIds));
    } catch {
      // Ignore storage errors
    }
  }, [recentIds]);

  const recordView = useCallback((carId) => {
    if (!carId) return;
    setRecentIds((prev) => {
      const filtered = prev.filter((id) => id !== carId);
      return [carId, ...filtered].slice(0, MAX_RECENT);
    });
  }, []);

  const clearRecent = useCallback(() => {
    setRecentIds([]);
  }, []);

  return {
    recentIds,
    recordView,
    clearRecent,
  };
}
