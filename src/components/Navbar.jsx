import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  CarFront,
  Heart,
  Menu,
  X,
  ChevronDown,
  GitCompareArrows,
  Search,
  ShoppingCart,
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/buy-cars', label: 'Buy Cars' },
  { to: '/sell-car', label: 'Sell Your Car', shortLabel: 'Sell Car' },
  { to: '/emi-calculator', label: 'EMI Calculator', shortLabel: 'EMI' },
  { to: '/brands', label: 'Brands', hasDropdown: true },
  { to: '/compare', label: 'Compare' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { wishlistCount, compareCount, cartCount, openCart, brands } = useMarketplace();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [brandMenuOpen, setBrandMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
    setBrandMenuOpen(false);
  }, [location.pathname, location.search]);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/buy-cars?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/buy-cars');
    }
    setMobileOpen(false);
  };

  return (
    <header className="glass-navbar sticky top-0 z-40">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-6 lg:px-8">
        {/* Brand wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight text-[#123B70] whitespace-nowrap shrink-0"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#123B70] to-[#2563EB] text-white shadow-sm">
            <CarFront className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>DriveNest</span>
        </Link>

        {/* Primary navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-3.5 xl:gap-5 shrink-0">
          {NAV_LINKS.map((item) => {
            if (item.hasDropdown) {
              return (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setBrandMenuOpen(true)}
                  onMouseLeave={() => setBrandMenuOpen(false)}
                >
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'text-[#2563EB] underline decoration-2 underline-offset-8'
                          : 'text-[#475569] hover:text-[#123B70]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </NavLink>

                  {brandMenuOpen ? (
                    <div className="absolute left-0 top-full pt-1.5 w-72 animate-fade-in">
                      <div className="glass-card bg-white/90 p-3">
                        <div className="grid grid-cols-2 gap-1">
                          {brands.map((brand) => (
                            <Link
                              key={brand.id}
                              to={`/buy-cars?brand=${encodeURIComponent(brand.name)}`}
                              className="rounded-lg px-2.5 py-2 text-xs font-medium text-[#172033] transition-colors hover:bg-[#EFF6FF] hover:text-[#123B70] whitespace-nowrap truncate"
                            >
                              {brand.name}
                            </Link>
                          ))}
                        </div>
                        <div className="mt-2 border-t border-[#E2E8F0] pt-2">
                          <Link
                            to="/brands"
                            className="block rounded-lg px-2.5 py-1.5 text-center text-xs font-semibold text-[#2563EB] hover:bg-[#EFF6FF]"
                          >
                            View All Brands
                          </Link>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#2563EB] underline decoration-2 underline-offset-8'
                      : 'text-[#475569] hover:text-[#123B70]'
                  }`
                }
              >
                <span>
                  {item.shortLabel ? (
                    <>
                      <span className="xl:hidden">{item.shortLabel}</span>
                      <span className="hidden xl:inline">{item.label}</span>
                    </>
                  ) : (
                    item.label
                  )}
                </span>
                {item.to === '/compare' && compareCount > 0 ? (
                  <span className="text-xs font-semibold text-[#2563EB] tabular-nums">
                    ({compareCount})
                  </span>
                ) : null}
              </NavLink>
            );
          })}
        </nav>

        {/* Search bar + Wishlist + Cart + Mobile menu */}
        <div className="flex flex-1 items-center justify-end gap-2 sm:gap-2.5 lg:flex-none shrink-0">
          <form
            onSubmit={handleSearch}
            role="search"
            className="hidden sm:flex items-center relative w-full max-w-[160px] xl:max-w-[205px]"
          >
            <Search
              className="pointer-events-none absolute left-3 h-4 w-4 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cars..."
              aria-label="Search cars"
              className="glass-input h-9 w-full pl-9 pr-3 text-sm placeholder:text-[#64748B]"
            />
          </form>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlistCount} saved cars)`}
            className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-[#CBD5E1]/70 bg-white/70 px-2.5 text-sm font-medium text-[#123B70] transition-colors hover:border-[#2563EB] hover:bg-white whitespace-nowrap shrink-0"
          >
            <Heart className={`h-4 w-4 ${wishlistCount > 0 ? 'fill-[#DC2626] text-[#DC2626]' : ''}`} />
            <span className="tabular-nums text-xs font-semibold">{wishlistCount}</span>
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart (${cartCount} cars)`}
            className="btn-primary h-9 px-3.5 text-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="tabular-nums text-xs font-semibold">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#CBD5E1] bg-white/80 text-[#123B70] hover:bg-white lg:hidden cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="border-t border-[#CBD5E1]/70 bg-white/95 backdrop-blur-lg lg:hidden animate-fade-in">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <form onSubmit={handleSearch} role="search" className="mb-3 flex gap-2 sm:hidden">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search brand, model, city..."
                  aria-label="Search cars"
                  className="glass-input h-10 w-full pl-9 pr-3 text-sm"
                />
              </div>
              <button
                type="submit"
                className="btn-primary h-10 px-4 text-sm shrink-0 cursor-pointer"
              >
                Search
              </button>
            </form>

            <nav aria-label="Mobile navigation" className="flex flex-col gap-0.5">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-[10px] px-3 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EFF6FF] text-[#2563EB]'
                        : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#123B70]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  {item.to === '/compare' && compareCount > 0 ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] tabular-nums">
                      <GitCompareArrows className="h-3.5 w-3.5" />
                      {compareCount}
                    </span>
                  ) : null}
                </NavLink>
              ))}

              <NavLink
                to="/wishlist"
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-[10px] px-3 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EFF6FF] text-[#2563EB]'
                      : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#123B70]'
                  }`
                }
              >
                <span>Wishlist</span>
                <span className="text-xs font-semibold text-[#64748B] tabular-nums">
                  {wishlistCount}
                </span>
              </NavLink>

              <NavLink
                to="/my-test-drives"
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-[10px] px-3 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EFF6FF] text-[#2563EB]'
                      : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#123B70]'
                  }`
                }
              >
                <span>My Test Drive Requests</span>
              </NavLink>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openCart();
                }}
                className="btn-primary mt-2 h-11 w-full text-sm cursor-pointer"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>Open Cart ({cartCount})</span>
              </button>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
