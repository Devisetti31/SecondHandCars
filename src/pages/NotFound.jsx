import React from 'react';
import { Link } from 'react-router-dom';
import { CarFront } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <div className="glass-card flex w-full flex-col items-center p-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
          <CarFront className="h-7 w-7" />
        </div>
        <p className="mt-5 font-display text-sm font-semibold text-[#2563EB] tabular-nums">404</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#123B70]">Page Not Found</h1>
        <p className="mt-2 text-sm text-[#64748B]">
          The page you are looking for doesn’t exist or may have moved. Head back to explore our
          pre-owned car listings.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary h-11 px-6 text-sm">
            Go Home
          </Link>
          <Link to="/buy-cars" className="btn-secondary h-11 px-6 text-sm">
            Browse Cars
          </Link>
        </div>
      </div>
    </div>
  );
}
