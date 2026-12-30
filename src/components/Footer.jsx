import React from 'react';
import { Link } from 'react-router-dom';
import { CarFront, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { contactInfo } from '../data/contactInfo';
import { buildTelUrl, buildWhatsAppUrl, buildMailtoUrl } from '../utils/whatsappMessage';

const POPULAR_BRANDS = ['Maruti Suzuki', 'Hyundai', 'Tata', 'Honda', 'Toyota'];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-12 border-t border-[#60A5FA]/20 bg-gradient-to-b from-[#123B70] to-[#0D2B52] text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-white"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                <CarFront className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>DriveNest</span>
            </Link>
            <p className="mt-2 text-xs leading-relaxed text-slate-200/90">
              Browse inspected sample pre-owned cars, compare specs side-by-side, and connect
              directly with sellers.
            </p>
            <p className="mt-2 text-[11px] text-slate-300/75">
              Sample/demo data for frontend demonstration.
            </p>
          </div>

          {/* Company & Explore */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white">Explore</h3>
            <ul className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-200/85">
              <li>
                <Link to="/buy-cars" className="hover:text-[#60A5FA] transition-colors">
                  Buy Cars
                </Link>
              </li>
              <li>
                <Link to="/brands" className="hover:text-[#60A5FA] transition-colors">
                  Browse Brands
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-[#60A5FA] transition-colors">
                  Compare Cars
                </Link>
              </li>
              <li>
                <Link to="/sell-car" className="hover:text-[#60A5FA] transition-colors">
                  Sell Your Car
                </Link>
              </li>
              <li>
                <Link to="/emi-calculator" className="hover:text-[#60A5FA] transition-colors">
                  EMI Calculator
                </Link>
              </li>
              <li>
                <Link to="/my-test-drives" className="hover:text-[#60A5FA] transition-colors">
                  My Test Drive Requests
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#60A5FA] transition-colors">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#60A5FA] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#60A5FA] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Brands */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white">Popular Brands</h3>
            <ul className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-200/85">
              {POPULAR_BRANDS.map((brand) => (
                <li key={brand}>
                  <Link
                    to={`/buy-cars?brand=${encodeURIComponent(brand)}`}
                    className="hover:text-[#60A5FA] transition-colors"
                  >
                    {brand}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/brands" className="font-medium text-[#60A5FA] hover:underline">
                  View all 12 brands
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white">Contact</h3>
            <ul className="mt-2.5 space-y-1.5 text-xs text-slate-200/85">
              <li>
                <a
                  href={buildTelUrl()}
                  className="inline-flex items-start gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                  <span className="tabular-nums">{contactInfo.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 hover:text-white transition-colors"
                >
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
              <li>
                <a
                  href={buildMailtoUrl()}
                  className="inline-flex items-start gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                  <span>{contactInfo.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#CBD5E1]" />
                <span>{contactInfo.shortAddress}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-white/15 pt-4 text-xs text-slate-300 sm:flex-row sm:items-center">
          <p>© {year} DriveNest. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/about" className="hover:text-[#60A5FA] transition-colors">
              Our Services
            </Link>
            <Link to="/buy-cars" className="hover:text-[#60A5FA] transition-colors">
              Inventory
            </Link>
            <Link to="/contact" className="hover:text-[#60A5FA] transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
