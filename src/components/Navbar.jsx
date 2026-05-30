import { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

// ─── Nav links config ──────────────────────────────────────────────
const NAV_LINKS = [
  { label: 'Home',          path: '/',             icon: '🏡' },
  { label: 'Marketplace',   path: '/marketplace',  icon: '🛒' },
  { label: 'Mandi Prices',  path: '/mandi',        icon: '📊' },
  { label: 'Weather',       path: '/weather',       icon: '🌤️' },
];

// ─── Logo SVG ──────────────────────────────────────────────────────
function KisanLogo({ collapsed = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 group select-none" aria-label="KisanSaathi Home">
      {/* Leaf icon mark */}
      <div className="relative w-9 h-9 flex-shrink-0">
        <div
          className="w-full h-full rounded-xl bg-gradient-to-br from-primary-500 to-primary-700
                     flex items-center justify-center shadow-md
                     group-hover:shadow-glow transition-all duration-300
                     group-hover:scale-105"
          style={{ borderRadius: '10px 10px 10px 4px' }}
        >
          {/* Stylised wheat/leaf mark */}
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 17V7" stroke="white" strokeWidth="1.6" strokeLinecap="round"/>
            <path d="M10 13C10 13 6 11 5 7C8 6 11 8 10 13Z" fill="white" opacity="0.9"/>
            <path d="M10 10C10 10 14 8 15 4C12 3 9 5 10 10Z" fill="white" opacity="0.7"/>
            <circle cx="10" cy="17" r="1.2" fill="white" opacity="0.8"/>
          </svg>
        </div>
        {/* Green dot indicator */}
        <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-primary-400 rounded-full border-2 border-white" />
      </div>

      {/* Wordmark */}
      {!collapsed && (
        <div className="flex flex-col leading-none">
          <span
            className="text-neutral-800 font-extrabold tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1875rem', letterSpacing: '-0.02em' }}
          >
            Kisan<span className="text-primary-500">Saathi</span>
          </span>
          <span
            className="text-neutral-400 font-semibold mt-0.5"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.625rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}
          >
            किसान का साथी
          </span>
        </div>
      )}
    </Link>
  );
}

// ─── Desktop Nav Item ──────────────────────────────────────────────
function DesktopNavItem({ link }) {
  return (
    <NavLink
      to={link.path}
      end={link.path === '/'}
      className={({ isActive }) =>
        `relative flex items-center gap-1.5 px-3.5 py-2 rounded-xl
         font-semibold text-sm transition-all duration-200 group
         ${isActive
           ? 'text-primary-600 bg-primary-50'
           : 'text-neutral-600 hover:text-primary-600 hover:bg-primary-50'
         }`
      }
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {({ isActive }) => (
        <>
          <span className="text-base leading-none transition-transform duration-200 group-hover:scale-110">
            {link.icon}
          </span>
          <span>{link.label}</span>
          {/* Active underline pip */}
          {isActive && (
            <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary-500" />
          )}
        </>
      )}
    </NavLink>
  );
}

// ─── Mobile Nav Item ───────────────────────────────────────────────
function MobileNavItem({ link, onClick }) {
  return (
    <NavLink
      to={link.path}
      end={link.path === '/'}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3.5 px-4 py-3.5 rounded-2xl
         font-semibold text-base transition-all duration-200
         ${isActive
           ? 'text-primary-700 bg-primary-50 border border-primary-200'
           : 'text-neutral-700 hover:text-primary-600 hover:bg-neutral-100'
         }`
      }
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {({ isActive }) => (
        <>
          <span
            className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0 transition-all
              ${isActive ? 'bg-primary-100' : 'bg-neutral-200 group-hover:bg-primary-100'}`}
          >
            {link.icon}
          </span>
          <span>{link.label}</span>
          {isActive && (
            <span className="ml-auto w-2 h-2 rounded-full bg-primary-500" />
          )}
        </>
      )}
    </NavLink>
  );
}

// ─── Main Navbar ───────────────────────────────────────────────────
export default function Navbar() {
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [scrolled, setScrolled]         = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const menuRef  = useRef(null);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  // Scroll detection
  useEffect(() => {
    const onScroll = () => {
      const scrollY   = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollY > 16);
      setScrollProgress(docHeight > 0 ? (scrollY / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    };
    if (mobileOpen) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [mobileOpen]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      {/* ── Scroll progress bar ── */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-primary-400 to-primary-600 z-[600] transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-hidden="true"
      />

      {/* ── Navbar shell ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-[500] transition-all duration-300
          ${scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-card border-b border-neutral-200/80 py-2'
            : 'bg-white/80 backdrop-blur-sm py-3'
          }`}
        role="banner"
      >
        <div className="container-app">
          <nav className="flex items-center justify-between" role="navigation" aria-label="Main navigation">

            {/* Logo */}
            <KisanLogo />

            {/* Desktop links — center */}
            <div className="hidden lg:flex items-center gap-1" role="menubar">
              {NAV_LINKS.map(link => (
                <DesktopNavItem key={link.path} link={link} />
              ))}
            </div>

            {/* Desktop auth CTAs */}
            <div className="hidden lg:flex items-center gap-2.5">
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl text-sm font-semibold text-neutral-600
                           hover:text-primary-600 hover:bg-primary-50
                           transition-all duration-200"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="btn btn-primary btn-sm shadow-sm"
              >
                🌱 Register Free
              </Link>
            </div>

            {/* Tablet: show Register + hamburger */}
            <div className="hidden sm:flex lg:hidden items-center gap-2">
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
              <HamburgerButton open={mobileOpen} onClick={() => setMobileOpen(o => !o)} />
            </div>

            {/* Mobile: only hamburger */}
            <div className="flex sm:hidden">
              <HamburgerButton open={mobileOpen} onClick={() => setMobileOpen(o => !o)} />
            </div>

          </nav>
        </div>
      </header>

      {/* ── Mobile Menu Backdrop ── */}
      <div
        className={`fixed inset-0 z-[400] bg-neutral-900/40 backdrop-blur-sm transition-opacity duration-300
          ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* ── Mobile Menu Drawer ── */}
      <div
        ref={menuRef}
        className={`fixed top-0 right-0 bottom-0 z-[450] w-[min(88vw,340px)]
                    bg-white shadow-2xl
                    transition-transform duration-350 ease-spring
                    flex flex-col
                    ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between p-5 border-b border-neutral-200">
          <KisanLogo />
          <button
            onClick={() => setMobileOpen(false)}
            className="w-9 h-9 rounded-xl bg-neutral-100 flex items-center justify-center
                       text-neutral-500 hover:bg-neutral-200 hover:text-neutral-700
                       transition-all duration-200"
            aria-label="Close menu"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Drawer nav links */}
        <div className="flex-1 overflow-y-auto p-4">
          <p
            className="text-xs font-bold uppercase tracking-widest text-neutral-400 px-2 mb-3 mt-1"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Navigation
          </p>
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map(link => (
              <MobileNavItem key={link.path} link={link} onClick={() => setMobileOpen(false)} />
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-neutral-200 my-4" />

          {/* Auth section */}
          <p
            className="text-xs font-bold uppercase tracking-widest text-neutral-400 px-2 mb-3"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Account
          </p>
          <div className="flex flex-col gap-2">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3.5 px-4 py-3.5 rounded-2xl font-semibold text-base
                         text-neutral-700 hover:text-primary-600 hover:bg-neutral-100
                         transition-all duration-200 border border-neutral-200"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              <span className="w-9 h-9 rounded-xl bg-neutral-200 flex items-center justify-center text-lg">👤</span>
              Login
            </Link>
            <Link
              to="/register"
              onClick={() => setMobileOpen(false)}
              className="btn btn-primary btn-lg w-full mt-1"
            >
              🌱 Register Free
            </Link>
          </div>
        </div>

        {/* Drawer footer */}
        <div className="p-5 border-t border-neutral-100 bg-neutral-50">
          <p className="text-xs text-neutral-400 text-center" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Empowering 🌾 Indian Farmers since 2024
          </p>
        </div>
      </div>

      {/* Spacer so content doesn't hide under fixed navbar */}
      <div className="h-[60px]" aria-hidden="true" />
    </>
  );
}

// ─── Hamburger Button ──────────────────────────────────────────────
function HamburgerButton({ open, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-10 h-10 rounded-xl bg-neutral-100 hover:bg-primary-50
                 flex flex-col items-center justify-center gap-[5px]
                 transition-all duration-200 hover:text-primary-600"
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open}
    >
      <span
        className={`block w-5 h-[2px] bg-current rounded-full transition-all duration-300 origin-center
          ${open ? 'rotate-45 translate-y-[7px] bg-primary-600' : 'bg-neutral-600'}`}
      />
      <span
        className={`block w-5 h-[2px] rounded-full transition-all duration-200
          ${open ? 'opacity-0 scale-x-0' : 'opacity-100 bg-neutral-600'}`}
      />
      <span
        className={`block w-5 h-[2px] bg-current rounded-full transition-all duration-300 origin-center
          ${open ? '-rotate-45 -translate-y-[7px] bg-primary-600' : 'bg-neutral-600'}`}
      />
    </button>
  );
}