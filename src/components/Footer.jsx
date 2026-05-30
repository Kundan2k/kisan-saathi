import { Link } from 'react-router-dom';

// ─── Footer link data ──────────────────────────────────────────────
const FOOTER_COLUMNS = [
  {
    heading: 'Platform',
    links: [
      { label: 'Marketplace',    path: '/marketplace' },
      { label: 'Mandi Prices',   path: '/mandi' },
      { label: 'Weather',         path: '/weather' },
      { label: 'Crop Advisory',  path: '/advisory' },
      { label: 'Soil Testing',   path: '/soil' },
    ],
  },
  {
    heading: 'Farmers',
    links: [
      { label: 'Register',         path: '/register' },
      { label: 'Login',            path: '/login' },
      { label: 'My Dashboard',     path: '/dashboard' },
      { label: 'My Crops',         path: '/my-crops' },
      { label: 'Sell Produce',     path: '/sell' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Government Schemes', path: '/schemes' },
      { label: 'Crop Calendar',       path: '/calendar' },
      { label: 'Expert Connect',      path: '/experts' },
      { label: 'Video Guides',        path: '/guides' },
      { label: 'FAQ',                 path: '/faq' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us',      path: '/about' },
      { label: 'Blog',          path: '/blog' },
      { label: 'Careers',       path: '/careers' },
      { label: 'Contact',       path: '/contact' },
      { label: 'Press Kit',     path: '/press' },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    label: 'Twitter / X',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.736-8.857L1.254 2.25H8.08l4.258 5.633 5.906-5.633zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
      </svg>
    ),
  },
];

// ─── Stat pill ─────────────────────────────────────────────────────
function StatPill({ value, label }) {
  return (
    <div className="flex flex-col items-center px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15">
      <span
        className="text-white font-extrabold text-xl leading-none"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {value}
      </span>
      <span
        className="text-primary-200 text-xs font-semibold mt-0.5 whitespace-nowrap"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {label}
      </span>
    </div>
  );
}

// ─── Footer ────────────────────────────────────────────────────────
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer role="contentinfo" className="mt-auto">

      {/* ── Top CTA band ── */}
      <div className="bg-gradient-to-br from-primary-800 via-primary-700 to-primary-900 relative overflow-hidden">
        {/* Background leaf pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none select-none" aria-hidden="true"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 50 Q20 30 30 10 Q40 30 30 50Z' fill='white'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
          }}
        />

        <div className="container-app py-12 relative">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Left: headline */}
            <div className="text-center lg:text-left max-w-lg">
              <p
                className="text-primary-200 text-xs font-bold uppercase tracking-widest mb-2"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Join 50,000+ Farmers
              </p>
              <h2
                className="text-white font-extrabold leading-tight mb-3"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}
              >
                Grow More. Earn More.<br />
                <span className="text-primary-300">With KisanSaathi.</span>
              </h2>
              <p
                className="text-primary-200/80 text-sm leading-relaxed"
                style={{ fontFamily: "'Nunito', sans-serif" }}
              >
                Free crop advisory, live mandi prices, weather alerts, and direct market access — built for every Indian farmer.
              </p>
            </div>

            {/* Right: stats + CTA */}
            <div className="flex flex-col items-center lg:items-end gap-5">
              <div className="flex flex-wrap justify-center gap-3">
                <StatPill value="50K+" label="Active Farmers" />
                <StatPill value="₹12Cr+" label="Trade Volume" />
                <StatPill value="500+" label="Mandis Covered" />
              </div>
              <Link
                to="/register"
                className="btn btn-xl"
                style={{
                  background: 'white',
                  color: '#1f8a25',
                  fontWeight: 700,
                  border: 'none',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                }}
              >
                🌱 Start for Free — No Cost
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main footer body ── */}
      <div className="bg-neutral-900">
        <div className="container-app py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-10 xl:gap-8">

            {/* Brand column (takes 2 cols on xl) */}
            <div className="xl:col-span-2 flex flex-col gap-5">
              {/* Logo on dark bg */}
              <Link to="/" className="flex items-center gap-2.5 group w-fit" aria-label="KisanSaathi">
                <div
                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700
                               flex items-center justify-center shadow-lg group-hover:shadow-glow transition-all"
                  style={{ borderRadius: '12px 12px 12px 4px' }}
                >
                  <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
                    <path d="M10 17V7" stroke="white" strokeWidth="1.6" strokeLinecap="round"/>
                    <path d="M10 13C10 13 6 11 5 7C8 6 11 8 10 13Z" fill="white" opacity="0.9"/>
                    <path d="M10 10C10 10 14 8 15 4C12 3 9 5 10 10Z" fill="white" opacity="0.7"/>
                    <circle cx="10" cy="17" r="1.2" fill="white" opacity="0.8"/>
                  </svg>
                </div>
                <div className="flex flex-col leading-none">
                  <span
                    className="text-white font-extrabold"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1875rem', letterSpacing: '-0.02em' }}
                  >
                    Kisan<span className="text-primary-400">Saathi</span>
                  </span>
                  <span
                    className="text-neutral-500 font-semibold mt-0.5"
                    style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.625rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}
                  >
                    किसान का साथी
                  </span>
                </div>
              </Link>

              <p
                className="text-neutral-400 text-sm leading-relaxed max-w-xs"
                style={{ fontFamily: "'Nunito', sans-serif" }}
              >
                India's most trusted agri-tech platform. Connecting farmers to markets, weather insights, and expert guidance — in their language.
              </p>

              {/* App store badges */}
              <div className="flex flex-wrap gap-2.5 mt-1">
                <a
                  href="#"
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-neutral-800
                             hover:bg-neutral-700 border border-neutral-700 hover:border-primary-600
                             transition-all duration-200 group"
                  aria-label="Download on Google Play"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#4cc44c">
                    <path d="M3.18 23.76c.3.17.64.24.99.2l12-12.26-3.49-3.56L3.18 23.76zm16.76-11.02L17 11.12 13.55 7.5l2.64-2.71c.31-.31.31-.82 0-1.13L4.93.28a.8.8 0 0 0-.99-.2L16.08 12l3.86-1.26zm.93.98l-3.72 1.21-3.4 3.47 3.48 3.56c.31.32.82.32 1.13 0l2.51-2.57c.31-.31.31-.82 0-1.13l.0-.54zm-17.7 7.53c.02.37.22.7.53.88l12.5-12.79-3.49-3.56L3.17 21.25z"/>
                  </svg>
                  <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    <div className="text-neutral-400 text-[9px] uppercase tracking-wider">Get it on</div>
                    <div className="text-white text-xs font-semibold leading-tight">Google Play</div>
                  </div>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-neutral-800
                             hover:bg-neutral-700 border border-neutral-700 hover:border-primary-600
                             transition-all duration-200"
                  aria-label="Download on App Store"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                  <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    <div className="text-neutral-400 text-[9px] uppercase tracking-wider">Download on</div>
                    <div className="text-white text-xs font-semibold leading-tight">App Store</div>
                  </div>
                </a>
              </div>

              {/* Social icons */}
              <div className="flex items-center gap-2 mt-1">
                {SOCIAL_LINKS.map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-9 h-9 rounded-xl bg-neutral-800 hover:bg-primary-600
                               text-neutral-400 hover:text-white flex items-center justify-center
                               transition-all duration-200 hover:scale-110"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {FOOTER_COLUMNS.map(col => (
              <div key={col.heading}>
                <h3
                  className="text-white font-bold text-sm mb-4 uppercase tracking-wider"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {col.heading}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map(l => (
                    <li key={l.path}>
                      <Link
                        to={l.path}
                        className="text-neutral-400 hover:text-primary-400 text-sm transition-colors duration-150"
                        style={{ fontFamily: "'Nunito', sans-serif" }}
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* ── Newsletter strip ── */}
          <div className="mt-12 pt-8 border-t border-neutral-800">
            <div className="flex flex-col md:flex-row items-center justify-between gap-5">
              <div>
                <p
                  className="text-white font-bold text-sm"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  🌾 Get crop & weather updates in your inbox
                </p>
                <p
                  className="text-neutral-500 text-xs mt-0.5"
                  style={{ fontFamily: "'Nunito', sans-serif" }}
                >
                  Weekly agri-market digest. Zero spam.
                </p>
              </div>
              <form
                className="flex w-full md:w-auto gap-2"
                onSubmit={e => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 md:w-64 px-4 py-2.5 rounded-xl bg-neutral-800 border border-neutral-700
                             text-white placeholder-neutral-500 text-sm outline-none
                             focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20
                             transition-all duration-200"
                  style={{ fontFamily: "'Nunito', sans-serif" }}
                  aria-label="Email address for newsletter"
                />
                <button
                  type="submit"
                  className="btn btn-primary btn-sm flex-shrink-0"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="bg-neutral-950 border-t border-neutral-800/60 py-4">
        <div className="container-app">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p
              className="text-neutral-600 text-xs text-center sm:text-left"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              © {year} KisanSaathi Technologies Pvt. Ltd. · Made with 🌱 in India
            </p>
            <div className="flex items-center gap-4">
              {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map(item => (
                <Link
                  key={item}
                  to={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-neutral-600 hover:text-neutral-400 text-xs transition-colors duration-150"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

    </footer>
  );
}