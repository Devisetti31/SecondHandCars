import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'carMarketplace_testDriveRequests';

function readRequests() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function generateBookingReference() {
  const num = Math.floor(100000 + Math.random() * 900000);
  const tail = Date.now().toString(36).slice(-3).toUpperCase();
  return `DN-TD-${tail}${num}`;
}

export function useTestDriveRequests() {
  const [testDriveRequests, setTestDriveRequests] = useState(readRequests);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(testDriveRequests));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [testDriveRequests]);

  const addTestDriveRequest = useCallback((requestData) => {
    const newRequest = {
      ...requestData,
      id: `td-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      reference: generateBookingReference(),
      status: 'Demo Request Submitted',
      createdAt: new Date().toISOString(),
    };
    setTestDriveRequests((prev) => [newRequest, ...prev]);
    return newRequest;
  }, []);

  const cancelTestDriveRequest = useCallback((id) => {
    setTestDriveRequests((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: 'Cancelled', cancelledAt: new Date().toISOString() }
          : item
      )
    );
  }, []);

  const deleteTestDriveRequest = useCallback((id) => {
    setTestDriveRequests((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return {
    testDriveRequests,
    testDriveCount: testDriveRequests.length,
    activeTestDriveCount: testDriveRequests.filter((r) => r.status !== 'Cancelled').length,
    addTestDriveRequest,
    cancelTestDriveRequest,
    deleteTestDriveRequest,
  };
}
