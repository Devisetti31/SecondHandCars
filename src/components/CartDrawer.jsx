import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingCart, Trash2, MessageCircle, Phone } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import CarImage from './CarImage';
import { formatPrice, formatKilometers } from '../utils/formatPrice';
import { buildWhatsAppUrl, buildTelUrl } from '../utils/whatsappMessage';

export default function CartDrawer() {
  const {
    cartOpen,
    closeCart,
    cartCars,
    cartCount,
    cartTotal,
    removeFromCart,
    clearCart,
    showToast,
  } = useMarketplace();

  useEffect(() => {
    if (!cartOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cartOpen, closeCart]);

  if (!cartOpen) return null;

  const cartSummaryMessage =
    cartCars.length > 0
      ? `Hello DriveNest, I would like to enquire about the following ${cartCars.length} car(s) in my cart:\n${cartCars
          .map(
            (car, idx) =>
              `${idx + 1}. ${car.year} ${car.brand} ${car.model} ${car.variant} (${formatPrice(car.price)})`
          )
          .join('\n')}\nTotal Sample Value: ${formatPrice(cartTotal)}`
      : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your vehicle cart"
    >
      <div
        className="fixed inset-0 bg-[#123B70]/40 backdrop-blur-xs transition-opacity"
        onClick={closeCart}
      />

      <div className="relative flex h-full w-full max-w-md flex-col border-l border-white/70 bg-white/92 backdrop-blur-xl shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#CBD5E1]/70 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="h-5 w-5 text-[#2563EB]" />
            <h2 className="font-display text-lg font-bold text-[#123B70]">
              Cart{' '}
              <span className="text-sm font-medium text-[#64748B] tabular-nums">({cartCount})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#CBD5E1] bg-white/80 text-[#475569] hover:bg-white hover:text-[#123B70] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cartCars.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
                <ShoppingCart className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-[#123B70]">
                Your cart is empty
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#64748B]">
                Add vehicles from the catalog or car details page to estimate totals and send a
                single WhatsApp enquiry.
              </p>
              <Link to="/buy-cars" onClick={closeCart} className="btn-primary mt-5 h-10 px-5 text-sm">
                Browse Cars
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E2E8F0]">
              {cartCars.map((car) => (
                <li key={car.id} className="flex gap-3.5 py-4 first:pt-0">
                  <Link
                    to={`/cars/${car.id}`}
                    onClick={closeCart}
                    className="h-20 w-24 shrink-0 overflow-hidden rounded-[10px] border border-[#CBD5E1] bg-[#E2E8F0]"
                  >
                    <CarImage
                      src={car.images?.[0]}
                      alt={`${car.brand} ${car.model}`}
                      label={`${car.brand} ${car.model}`}
                      sizes="96px"
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/cars/${car.id}`}
                        onClick={closeCart}
                        className="font-display text-sm font-semibold text-[#172033] hover:text-[#2563EB] truncate"
                      >
                        {car.brand} {car.model}
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          removeFromCart(car.id);
                          showToast(`Removed ${car.brand} ${car.model} from cart`, 'info');
                        }}
                        aria-label={`Remove ${car.brand} ${car.model} from cart`}
                        className="text-[#94A3B8] hover:text-[#DC2626] transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#64748B] truncate">
                      {car.year} · {car.variant} · {formatKilometers(car.kilometers)}
                    </p>
                    <p className="mt-auto pt-1.5 font-display text-sm font-bold text-[#123B70] tabular-nums">
                      {formatPrice(car.price)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cartCars.length > 0 ? (
          <div className="space-y-3 border-t border-[#CBD5E1]/70 bg-[#F1F5F9]/90 px-5 py-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-[#475569]">Estimated Total</span>
              <span className="font-display text-xl font-bold text-[#123B70] tabular-nums">
                {formatPrice(cartTotal)}
              </span>
            </div>
            <p className="text-[11px] text-[#64748B]">
              Sample vehicle prices stored locally in your browser. Enquire directly to confirm
              availability.
            </p>

            <div className="grid gap-2">
              <a
                href={buildWhatsAppUrl({ message: cartSummaryMessage })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-[#16A34A] px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Enquire All via WhatsApp</span>
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a href={buildTelUrl()} className="btn-primary h-10 px-3 text-xs">
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call Desk</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    showToast('Cleared all vehicles from cart.', 'info');
                  }}
                  className="btn-danger h-10 px-3 text-xs cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Clear Cart</span>
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
