import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

const NAV_LINKS = [
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/hair-beauty', label: 'Hair & Beauty' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const useTransparentStyle = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
          useTransparentStyle
            ? 'bg-gradient-to-b from-black/50 to-transparent text-white border-b border-transparent'
            : 'bg-white/95 backdrop-blur-md text-[#080808] border-b border-[#E2DFDA]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="font-display text-lg md:text-xl font-bold tracking-[-0.03em] uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            {SALON_INFO.shortName}
          </Link>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-xs uppercase tracking-[0.12em] font-medium whitespace-nowrap shrink-0 transition-opacity duration-150 py-1 border-b ${
                    isActive
                      ? useTransparentStyle
                        ? 'border-white opacity-100'
                        : 'border-[#080808] opacity-100'
                      : 'border-transparent opacity-80 hover:opacity-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Primary CTA + Mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/book-appointment"
              className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs uppercase tracking-[0.1em] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                useTransparentStyle
                  ? 'bg-white text-[#080808] hover:bg-[#EAE5DC]'
                  : 'bg-[#080808] text-white hover:bg-[#2A2927]'
              }`}
            >
              Book Appointment
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Menu Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-30 bg-white text-[#080808] pt-24 pb-10 px-6 flex flex-col justify-between md:hidden overflow-y-auto"
        >
          <nav className="flex flex-col border-t border-[#E2DFDA]">
            <NavLink
              to="/"
              onClick={() => setMobileOpen(false)}
              className="py-4 border-b border-[#E2DFDA] font-display text-2xl font-semibold uppercase tracking-tight"
            >
              Home
            </NavLink>
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `py-4 border-b border-[#E2DFDA] font-display text-2xl font-semibold uppercase tracking-tight flex items-center justify-between ${
                    isActive ? 'text-[#080808]' : 'text-[#5A5854]'
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="text-sm font-sans font-normal">→</span>
              </NavLink>
            ))}
          </nav>

          <div className="space-y-4 pt-8">
            <Link
              to="/book-appointment"
              onClick={() => setMobileOpen(false)}
              className="w-full py-4 px-6 bg-[#080808] text-white text-center text-xs uppercase tracking-[0.14em] font-semibold block"
            >
              Book an Appointment
            </Link>
            <div className="text-xs text-[#5A5854] space-y-1">
              <p>{SALON_INFO.address}</p>
              <a href={SALON_INFO.phoneHref} className="block font-medium text-[#080808]">
                {SALON_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
