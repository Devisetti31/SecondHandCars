import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MarketplaceProvider, useMarketplace } from './context/MarketplaceContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import BackToTop from './components/BackToTop';
import ToastContainer from './components/ToastContainer';
import Home from './pages/Home';

const BuyCars = lazy(() => import('./pages/BuyCars'));
const CarDetails = lazy(() => import('./pages/CarDetails'));
const BrowseBrands = lazy(() => import('./pages/BrowseBrands'));
const CompareCars = lazy(() => import('./pages/CompareCars'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
const EMICalculatorPage = lazy(() => import('./pages/EMICalculatorPage'));
const SellCarPage = lazy(() => import('./pages/SellCarPage'));
const MyTestDriveRequests = lazy(() => import('./pages/MyTestDriveRequests'));
const CartDrawer = lazy(() => import('./components/CartDrawer'));

function PageFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-busy="true">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-[#E2E8F0]" />
      <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="glass-card overflow-hidden">
            <div className="aspect-[4/3] animate-pulse bg-[#E2E8F0]" />
            <div className="space-y-3 p-5">
              <div className="h-4 w-24 animate-pulse rounded bg-[#E2E8F0]" />
              <div className="h-5 w-44 animate-pulse rounded bg-[#E2E8F0]" />
              <div className="h-9 w-full animate-pulse rounded-[10px] bg-[#E2E8F0]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LazyCartDrawer() {
  const { cartOpen } = useMarketplace();
  if (!cartOpen) return null;
  return (
    <Suspense fallback={null}>
      <CartDrawer />
    </Suspense>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MarketplaceProvider>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col text-[var(--text-primary)]">
          <Navbar />
          <main className="flex-1">
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/buy-cars" element={<BuyCars />} />
                <Route path="/cars/:id" element={<CarDetails />} />
                <Route path="/brands" element={<BrowseBrands />} />
                <Route path="/compare" element={<CompareCars />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/emi-calculator" element={<EMICalculatorPage />} />
                <Route path="/sell-car" element={<SellCarPage />} />
                <Route path="/my-test-drives" element={<MyTestDriveRequests />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <LazyCartDrawer />
          <BackToTop />
          <ToastContainer />
        </div>
      </MarketplaceProvider>
    </BrowserRouter>
  );
}
