import React from 'react';
import { X, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useMarketplace();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((toast) => {
        const icon =
          toast.tone === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4ADE80]" />
          ) : toast.tone === 'warning' ? (
            <AlertTriangle className="h-4 w-4 shrink-0 text-[#FBBF24]" />
          ) : (
            <Info className="h-4 w-4 shrink-0 text-[#60A5FA]" />
          );

        return (
          <div
            key={toast.id}
            className="animate-fade-in flex items-center gap-3 rounded-[12px] border border-[#60A5FA]/30 bg-[#123B70]/92 px-4 py-3 text-sm text-white shadow-xl backdrop-blur-md"
          >
            {icon}
            <p className="flex-1 leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-white/75 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
