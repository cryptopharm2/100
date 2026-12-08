import { Link } from 'react-router-dom';
import { MessageCircle, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { SALON_INFO, buildWhatsAppDirectUrl } from '../data/salonData';

export default function Footer() {
  const whatsappUrl = buildWhatsAppDirectUrl();

  return (
    <footer className="bg-[#080808] text-white border-t border-[#222220]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <Link
              to="/"
              className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] uppercase block"
            >
              {SALON_INFO.name}
            </Link>
            <p className="text-sm text-white/70 max-w-md leading-relaxed">
              Bespoke haircare, restorative skincare, and architectural grooming crafted in a calm,
              modern studio in Ibeju Lekki, Lagos.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-white text-[#080808] text-xs uppercase tracking-[0.12em] font-semibold hover:bg-[#EAE5DC] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Concierge</span>
              </a>
              <Link
                to="/book-appointment"
                className="inline-flex items-center gap-2 px-5 py-3 border border-white/30 text-white text-xs uppercase tracking-[0.12em] font-semibold hover:border-white transition-colors whitespace-nowrap"
              >
                <span>Book Appointment</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.16em] text-white/50 font-semibold">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/hair-beauty" className="hover:text-white transition-colors">
                  Hair &amp; Beauty
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.16em] text-white/50 font-semibold">
              Services
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <Link
                  to="/services?category=hair-treatments"
                  className="hover:text-white transition-colors"
                >
                  Hair &amp; Treatments
                </Link>
              </li>
              <li>
                <Link
                  to="/services?category=beauty-skincare"
                  className="hover:text-white transition-colors"
                >
                  Beauty &amp; Skincare
                </Link>
              </li>
              <li>
                <Link
                  to="/services?category=haircuts-grooming"
                  className="hover:text-white transition-colors"
                >
                  Haircuts &amp; Grooming
                </Link>
              </li>
              <li>
                <Link to="/book-appointment" className="hover:text-white transition-colors">
                  Private Consultations
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.16em] text-white/50 font-semibold">
              Visit Our Studio
            </h3>
            <div className="space-y-4 text-sm text-white/80">
              <a
                href={SALON_INFO.mapQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 shrink-0 mt-1 text-white/60" />
                <span>{SALON_INFO.address}</span>
              </a>
              <a
                href={SALON_INFO.phoneHref}
                className="flex items-center gap-3 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0 text-white/60" />
                <span>{SALON_INFO.phoneDisplay}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0 text-white/60" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <p>© 2026 ONE-100 CUT AND BEAUTY SALON. All Rights Reserved.</p>
          <p>Ibeju Lekki, Lagos, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
