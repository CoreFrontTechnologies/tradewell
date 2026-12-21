import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowUp } from 'lucide-react';
import { SERVICES } from '../data/services';

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm transition-colors ${
      isActive ? 'text-[#1C1612] font-medium' : 'text-[#5A5046] hover:text-[#1C1612]'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1C1612]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 border-b border-[#E4DDD0] bg-[#FAF7F2]/92 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
          {/* Left: Wordmark */}
          <Link
            to="/"
            className="font-editorial text-[1.65rem] font-medium tracking-tight text-[#1C1612] hover:opacity-85 transition-opacity"
          >
            Tradewell
          </Link>

          {/* Center/Right: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {/* Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setServicesOpen((o) => !o)}
                aria-expanded={servicesOpen}
                className={`inline-flex items-center gap-1 text-sm transition-colors ${
                  location.pathname.startsWith('/services')
                    ? 'text-[#1C1612] font-medium'
                    : 'text-[#5A5046] hover:text-[#1C1612]'
                }`}
              >
                Services
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-0 top-full mt-3 w-[340px] rounded-2xl border border-[#DFD6C7] bg-[#FAF7F2] p-2.5 shadow-xl shadow-[#1C1612]/10">
                  <Link
                    to="/services"
                    className="block rounded-xl px-3.5 py-2.5 text-xs font-mono uppercase tracking-[0.14em] text-[#B5541C] hover:bg-[#F2ECE1] transition-colors"
                  >
                    All six services →
                  </Link>
                  <div className="my-1.5 border-t border-[#E4DDD0]" />
                  <div className="space-y-0.5">
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        className="block rounded-xl px-3.5 py-2 text-sm text-[#1C1612] hover:bg-[#F2ECE1] transition-colors"
                      >
                        <span className="font-mono text-[11px] text-[#7D7165] mr-2">
                          {service.number}
                        </span>
                        {service.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/industries" className={navLinkClass}>
              Industries
            </NavLink>
            <NavLink to="/approach" className={navLinkClass}>
              Our approach
            </NavLink>
            <NavLink to="/work" className={navLinkClass}>
              Work
            </NavLink>
            <NavLink to="/insights" className={navLinkClass}>
              Insights
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
          </nav>

          {/* Right: Primary Pill CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#B5541C] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#964111] focus:outline-none focus:ring-2 focus:ring-[#B5541C] focus:ring-offset-2 focus:ring-offset-[#FAF7F2]"
            >
              Discuss an ecommerce review
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden items-center justify-center rounded-full border border-[#DFD6C7] bg-white p-2 text-[#1C1612] hover:bg-[#F2ECE1] transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E4DDD0] bg-[#FAF7F2] px-5 py-6 space-y-5 max-h-[calc(100vh-72px)] overflow-y-auto">
            <div className="space-y-2">
              <Link
                to="/services"
                className="block py-1.5 text-base font-medium text-[#1C1612]"
              >
                Services overview
              </Link>
              <div className="pl-3 space-y-1.5 border-l border-[#DFD6C7]">
                {SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="block py-1 text-sm text-[#5A5046] hover:text-[#1C1612]"
                  >
                    {service.number} — {service.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t border-[#E4DDD0] pt-4">
              <Link to="/industries" className="block py-1.5 text-base text-[#1C1612]">
                Industries
              </Link>
              <Link to="/approach" className="block py-1.5 text-base text-[#1C1612]">
                Our approach
              </Link>
              <Link to="/work" className="block py-1.5 text-base text-[#1C1612]">
                Work (illustrative scenario)
              </Link>
              <Link to="/insights" className="block py-1.5 text-base text-[#1C1612]">
                Insights
              </Link>
              <Link to="/about" className="block py-1.5 text-base text-[#1C1612]">
                About
              </Link>
              <Link to="/faqs" className="block py-1.5 text-base text-[#1C1612]">
                FAQs
              </Link>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                className="flex w-full items-center justify-center rounded-full bg-[#B5541C] px-5 py-3 text-sm font-medium text-white hover:bg-[#964111]"
              >
                Discuss an ecommerce review
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Multi-column Footer */}
      <footer className="border-t border-[#E4DDD0] bg-[#FAF7F2] text-[#1C1612]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.2fr_1.1fr]">
            {/* Brand Column */}
            <div>
              <Link to="/" className="font-editorial text-2xl font-medium text-[#1C1612]">
                Tradewell
              </Link>
              <p className="mt-3 text-sm leading-relaxed text-[#5A5046] max-w-xs">
                Ecommerce growth and operations for stores, catalogs, and customer journeys.
              </p>
              <div className="mt-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center rounded-full border border-[#D8CFC0] bg-white px-4 py-2 text-xs font-medium text-[#1C1612] hover:border-[#B5541C]/50 transition-colors"
                >
                  Discuss an ecommerce review
                </Link>
              </div>
            </div>

            {/* Explore */}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D7165]">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#5A5046]">
                <li>
                  <Link to="/" className="hover:text-[#1C1612] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-[#1C1612] transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/industries" className="hover:text-[#1C1612] transition-colors">
                    Industries
                  </Link>
                </li>
                <li>
                  <Link to="/approach" className="hover:text-[#1C1612] transition-colors">
                    Our approach
                  </Link>
                </li>
                <li>
                  <Link to="/work" className="hover:text-[#1C1612] transition-colors">
                    Work
                  </Link>
                </li>
                <li>
                  <Link to="/insights" className="hover:text-[#1C1612] transition-colors">
                    Insights
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#1C1612] transition-colors">
                    About
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D7165]">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#5A5046]">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="hover:text-[#1C1612] transition-colors"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal & Company Info */}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D7165]">
                Legal &amp; Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#5A5046]">
                <li>
                  <Link to="/faqs" className="hover:text-[#1C1612] transition-colors">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link to="/legal" className="hover:text-[#1C1612] transition-colors">
                    Privacy and legal notice
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#1C1612] transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>

              <div className="mt-6 rounded-xl border border-[#E4DDD0] bg-[#F2ECE1]/60 p-4 text-xs leading-relaxed text-[#5A5046]">
                <p className="font-medium text-[#1C1612]">
                  Tradewell is a brand of Nxtfluencez LLC
                </p>
                <p className="mt-1">
                  A limited liability company registered in Delaware, United States.
                </p>
                <p className="mt-2 font-mono text-[11px] text-[#7D7165]">
                  Company address (not a visitor office):
                </p>
                <address className="mt-0.5 not-italic text-[#1C1612]">
                  8 The Green, STE A<br />
                  Dover, DE 19901<br />
                  United States
                </address>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4DDD0] pt-8 text-xs text-[#7D7165]">
            <p>© {new Date().getFullYear()} Tradewell (Nxtfluencez LLC). All rights reserved.</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD6C7] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1C1612] hover:bg-[#F2ECE1] transition-colors"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
