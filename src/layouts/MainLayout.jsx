import { Outlet, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';

/**
 * MainLayout
 * ──────────
 * Wraps every public-facing page.
 * Renders: Navbar → <main> with <Outlet /> → Footer
 *
 * Usage in routes/index.jsx:
 *   {
 *     element: <MainLayout />,
 *     children: [
 *       { index: true,        element: <HomePage /> },
 *       { path: 'marketplace', element: <MarketplacePage /> },
 *       ...
 *     ]
 *   }
 *
 * Props (optional, via React Router state or future context):
 *   - noFooter  → pass state={{ noFooter: true }} from a child route if needed
 *   - noPadding → use layout variant instead
 */
export default function MainLayout() {
  const location    = useLocation();
  const mainRef     = useRef(null);

  // Scroll to top on every route change, smooth
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  // Announce route change to screen readers
  useEffect(() => {
    const msg = document.getElementById('route-announcer');
    if (msg) {
      msg.textContent = '';
      // Brief delay so the DOM clears before re-announcing
      const id = setTimeout(() => {
        msg.textContent = `Navigated to ${document.title}`;
      }, 100);
      return () => clearTimeout(id);
    }
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-neutral-50 antialiased">

      {/* Screen reader route announcer */}
      <span
        id="route-announcer"
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      />

      {/* Skip-to-content link (accessibility) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4
                   focus:z-[9999] focus:px-4 focus:py-2 focus:rounded-lg
                   focus:bg-primary-500 focus:text-white focus:font-semibold
                   focus:shadow-lg focus:outline-none transition-all"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        Skip to main content
      </a>

      {/* Navbar */}
      <Navbar />

      {/* Page content */}
      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        className="flex-1 outline-none"
        role="main"
      >
        {/* Page transition wrapper */}
        <div
          key={location.pathname}
          className="animate-fade-in"
          style={{ animationDuration: '280ms' }}
        >
          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

// ─── Alternate layout variants ─────────────────────────────────────

/**
 * DashboardLayout
 * For authenticated pages — no footer, optional sidebar slot.
 * Build this out when you add the dashboard.
 */
export function DashboardLayout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-neutral-100 antialiased">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar placeholder — wire up later */}
        <aside
          id="dashboard-sidebar"
          className="hidden lg:flex w-64 flex-shrink-0 border-r border-neutral-200 bg-white"
          role="complementary"
          aria-label="Dashboard sidebar"
        >
          {/* <DashboardSidebar /> */}
        </aside>

        {/* Main content */}
        <main
          id="main-content"
          className="flex-1 overflow-y-auto outline-none p-6"
          role="main"
          tabIndex={-1}
        >
          <div key={location.pathname} className="animate-fade-in max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

/**
 * AuthLayout
 * Centered card layout for Login / Register pages.
 */
export function AuthLayout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4 bg-field"
      style={{ backgroundImage: 'linear-gradient(135deg, #f0faf0 0%, #fdfcf8 50%, #f5f2ea 100%)' }}
    >
      {/* Logo centred at top */}
      <a href="/" className="mb-8 flex items-center gap-2.5 group">
        <div
          className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700
                     flex items-center justify-center shadow-md group-hover:shadow-glow transition-all"
          style={{ borderRadius: '12px 12px 12px 4px' }}
        >
          <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
            <path d="M10 17V7" stroke="white" strokeWidth="1.6" strokeLinecap="round"/>
            <path d="M10 13C10 13 6 11 5 7C8 6 11 8 10 13Z" fill="white" opacity="0.9"/>
            <path d="M10 10C10 10 14 8 15 4C12 3 9 5 10 10Z" fill="white" opacity="0.7"/>
            <circle cx="10" cy="17" r="1.2" fill="white" opacity="0.8"/>
          </svg>
        </div>
        <span
          className="text-neutral-800 font-extrabold text-xl"
          style={{ fontFamily: "'Playfair Display', serif", letterSpacing: '-0.02em' }}
        >
          Kisan<span className="text-primary-500">Saathi</span>
        </span>
      </a>

      {/* Auth card */}
      <div className="w-full max-w-md animate-scale-in">
        <div className="card card-elevated p-8">
          <Outlet />
        </div>
      </div>

      <p
        className="mt-6 text-neutral-400 text-xs"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        © {new Date().getFullYear()} KisanSaathi · Made with 🌱 in India
      </p>
    </div>
  );
}