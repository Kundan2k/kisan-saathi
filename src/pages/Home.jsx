import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

// ─────────────────────────────────────────────────────────────────
// HOOK: Intersection Observer for scroll-triggered animations
// ─────────────────────────────────────────────────────────────────
function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.12, ...options }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

// ─────────────────────────────────────────────────────────────────
// ANIMATED COUNTER
// ─────────────────────────────────────────────────────────────────
function AnimatedCounter({ target, suffix = '', prefix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView();
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return <span ref={ref}>{prefix}{count.toLocaleString('en-IN')}{suffix}</span>;
}

// ─────────────────────────────────────────────────────────────────
// SECTION WRAPPER with fade-up animation
// ─────────────────────────────────────────────────────────────────
function RevealSection({ children, className = '', delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: '🌾',
    color: 'bg-primary-100 text-primary-700',
    title: 'Smart Crop Advisory',
    desc: 'AI-powered recommendations tailored to your soil type, region, and season. Know exactly what to grow and when.',
    tag: 'AI Powered',
    tagColor: 'badge-green',
  },
  {
    icon: '📊',
    color: 'bg-sky-100 text-sky-700',
    title: 'Live Mandi Prices',
    desc: 'Real-time prices from 500+ mandis across India. Compare rates and sell at the highest value market.',
    tag: 'Live Data',
    tagColor: 'badge-sky',
  },
  {
    icon: '🛒',
    color: 'bg-earth-100 text-earth-700',
    title: 'Direct Marketplace',
    desc: 'Sell your produce directly to buyers — no middlemen, no commission. Get fair prices every time.',
    tag: 'Zero Commission',
    tagColor: 'badge-earth',
  },
  {
    icon: '🌤️',
    color: 'bg-sky-100 text-sky-700',
    title: 'Hyperlocal Weather',
    desc: '7-day weather forecasts for your exact village. Plan irrigation, spraying, and harvesting around the weather.',
    tag: 'Village Level',
    tagColor: 'badge-sky',
  },
  {
    icon: '🏛️',
    color: 'bg-primary-100 text-primary-700',
    title: 'Government Schemes',
    desc: 'Discover PM-Kisan, crop insurance, subsidy schemes you qualify for. Apply directly from the app.',
    tag: 'Free Benefits',
    tagColor: 'badge-green',
  },
  {
    icon: '👨‍🌾',
    color: 'bg-earth-100 text-earth-700',
    title: 'Expert Connect',
    desc: 'Chat with certified agri-experts in your language. Get answers on pest control, fertilizers, and more.',
    tag: 'Hindi & Regional',
    tagColor: 'badge-earth',
  },
];

const BENEFITS = [
  { icon: '💰', title: 'Earn 40% More', desc: 'Farmers using KisanSaathi earn up to 40% more by accessing the best markets and eliminating middlemen.' },
  { icon: '📱', title: 'Works on Basic Phones', desc: 'Designed for 2G networks and entry-level smartphones. No internet? SMS alerts still reach you.' },
  { icon: '🗣️', title: '12 Indian Languages', desc: 'Available in Hindi, Marathi, Telugu, Tamil, Bengali, Gujarati and 6 more regional languages.' },
  { icon: '🔒', title: 'Aadhaar-Verified', desc: 'Secure Aadhaar-based onboarding. Your farm data stays private and is never sold to third parties.' },
];

const STATS = [
  { value: 50000, suffix: '+', label: 'Active Farmers', icon: '👨‍🌾' },
  { value: 500,   suffix: '+', label: 'Mandis Covered', icon: '🏪' },
  { value: 12,    suffix: 'Cr+', prefix: '₹', label: 'Trade Volume', icon: '💰' },
  { value: 18,    suffix: '+', label: 'Indian States', icon: '🗺️' },
];

const TESTIMONIALS = [
  {
    name: 'Ramesh Patel',
    location: 'Vidisha, MP',
    crop: 'Soybean Farmer',
    text: 'KisanSaathi ne mujhe sahi mandi price dikhaya. Pehle adhatiya jo deta tha le leta tha — ab main khud best rate dhundh leta hoon.',
    avatar: 'RP',
    rating: 5,
  },
  {
    name: 'Sunita Devi',
    location: 'Nashik, MH',
    crop: 'Onion & Tomato',
    text: 'Weather forecast ne meri fasal bachali. Baarish aa rahi thi, app ne 2 din pehle alert diya. Maine timely harvest kar li.',
    avatar: 'SD',
    rating: 5,
  },
  {
    name: 'Gurpreet Singh',
    location: 'Ludhiana, PB',
    crop: 'Wheat & Rice',
    text: 'PM-Kisan aur soil health card scheme ka pata nahi tha. KisanSaathi app ne bata ke direct apply karaya. ₹6000 mile account mein.',
    avatar: 'GS',
    rating: 5,
  },
];

// ─────────────────────────────────────────────────────────────────
// HERO SECTION
// ─────────────────────────────────────────────────────────────────
function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 80); }, []);

  return (
    <section
      className="relative overflow-hidden min-h-[92vh] flex items-center"
      style={{ background: 'linear-gradient(150deg, #072a09 0%, #166b1b 35%, #2da832 75%, #4cc44c 100%)' }}
    >
      {/* ── Decorative background elements ── */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        {/* Large soft circles */}
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #78d878 0%, transparent 70%)' }} />
        <div className="absolute -bottom-48 -left-24 w-[500px] h-[500px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #4cc44c 0%, transparent 70%)' }} />

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }} />

        {/* Floating SVG leaf shapes */}
        <svg className="absolute top-16 right-[8%] w-20 h-20 opacity-20" style={{ animation: 'leafFloat 6s ease-in-out infinite' }} viewBox="0 0 80 80" fill="none">
          <path d="M40 70 Q10 50 15 20 Q45 5 65 30 Q70 60 40 70Z" fill="white"/>
        </svg>
        <svg className="absolute bottom-24 right-[18%] w-14 h-14 opacity-15" style={{ animation: 'leafFloat 8s ease-in-out infinite reverse' }} viewBox="0 0 60 60" fill="none">
          <path d="M30 55 Q8 38 12 15 Q35 4 50 22 Q54 46 30 55Z" fill="white"/>
        </svg>
        <svg className="absolute top-1/3 left-[5%] w-10 h-10 opacity-15" style={{ animation: 'leafFloat 7s ease-in-out infinite 2s' }} viewBox="0 0 40 40" fill="none">
          <path d="M20 36 Q5 25 8 10 Q23 3 33 14 Q36 30 20 36Z" fill="white"/>
        </svg>

        {/* Wheat stalks decorative */}
        <svg className="absolute bottom-0 left-0 h-64 w-auto opacity-10" viewBox="0 0 200 260" fill="none">
          {[0,1,2,3,4].map(i => (
            <g key={i} transform={`translate(${20+i*38}, 0)`}>
              <line x1="12" y1="260" x2="12" y2="40" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              {[-1,0,1].map(j => (
                <ellipse key={j} cx={12+j*10} cy={40+Math.abs(j)*12} rx="8" ry="4"
                  transform={`rotate(${j*25} ${12+j*10} ${40+Math.abs(j)*12})`}
                  fill="white"/>
              ))}
            </g>
          ))}
        </svg>
        <svg className="absolute bottom-0 right-0 h-48 w-auto opacity-10 scale-x-[-1]" viewBox="0 0 200 260" fill="none">
          {[0,1,2].map(i => (
            <g key={i} transform={`translate(${20+i*48}, 0)`}>
              <line x1="12" y1="260" x2="12" y2="60" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              {[-1,0,1].map(j => (
                <ellipse key={j} cx={12+j*10} cy={60+Math.abs(j)*12} rx="8" ry="4"
                  transform={`rotate(${j*25} ${12+j*10} ${60+Math.abs(j)*12})`}
                  fill="white"/>
              ))}
            </g>
          ))}
        </svg>
      </div>

      <div className="container-app relative z-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* ── Left: Text content ── */}
          <div>
            {/* Overline badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{
                background: 'rgba(255,255,255,0.12)',
                border: '1px solid rgba(255,255,255,0.22)',
                backdropFilter: 'blur(8px)',
                opacity: loaded ? 1 : 0,
                transform: loaded ? 'translateY(0)' : 'translateY(16px)',
                transition: 'opacity 0.6s ease 100ms, transform 0.6s ease 100ms',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-primary-300 animate-pulse-green" />
              <span className="text-primary-100 text-xs font-bold uppercase tracking-widest"
                style={{ fontFamily: "'DM Sans', sans-serif" }}>
                India's #1 Agri-Tech Platform
              </span>
            </div>

            {/* Main headline */}
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)',
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: 'white',
                marginBottom: '1.5rem',
                opacity: loaded ? 1 : 0,
                transform: loaded ? 'translateY(0)' : 'translateY(24px)',
                transition: 'opacity 0.65s ease 200ms, transform 0.65s ease 200ms',
              }}
            >
              खेती को बनाएं{' '}
              <span style={{
                background: 'linear-gradient(135deg, #78d878, #d6f5d6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                स्मार्ट
              </span>
              {' '}और{' '}
              <span style={{
                background: 'linear-gradient(135deg, #ceaa82, #f2e8d8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                लाभकारी
              </span>
            </h1>

            {/* English sub-tagline */}
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 'clamp(1rem, 1.8vw, 1.2rem)',
                color: 'rgba(214, 245, 214, 0.85)',
                lineHeight: 1.65,
                maxWidth: '480px',
                marginBottom: '2.25rem',
                fontWeight: 400,
                opacity: loaded ? 1 : 0,
                transform: loaded ? 'translateY(0)' : 'translateY(24px)',
                transition: 'opacity 0.65s ease 320ms, transform 0.65s ease 320ms',
              }}
            >
              Grow smarter with real-time mandi prices, AI crop advisory, hyperlocal weather, and direct access to buyers — all in one free app.
            </p>

            {/* CTA buttons */}
            <div
              className="flex flex-wrap gap-3"
              style={{
                opacity: loaded ? 1 : 0,
                transform: loaded ? 'translateY(0)' : 'translateY(24px)',
                transition: 'opacity 0.65s ease 420ms, transform 0.65s ease 420ms',
              }}
            >
              <Link
                to="/marketplace"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-bold text-primary-800 transition-all duration-250 hover:scale-105 hover:shadow-2xl"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '1rem',
                  background: 'white',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
                }}
              >
                <span>🛒</span>
                Explore Marketplace
              </Link>
              <Link
                to="/mandi"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-bold transition-all duration-250 hover:scale-105"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '1rem',
                  background: 'rgba(255,255,255,0.12)',
                  border: '2px solid rgba(255,255,255,0.3)',
                  color: 'white',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <span>📊</span>
                Check Mandi Prices
              </Link>
            </div>

            {/* Trust signals */}
            <div
              className="flex flex-wrap items-center gap-5 mt-8"
              style={{
                opacity: loaded ? 1 : 0,
                transition: 'opacity 0.65s ease 550ms',
              }}
            >
              {[
                { icon: '✓', text: 'Free Forever' },
                { icon: '✓', text: '12 Languages' },
                { icon: '✓', text: 'No Middlemen' },
              ].map(t => (
                <div key={t.text} className="flex items-center gap-1.5">
                  <span className="text-primary-300 font-bold text-sm">{t.icon}</span>
                  <span className="text-primary-100/80 text-sm font-medium"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}>{t.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Hero visual ── */}
          <div
            className="relative flex items-center justify-center lg:justify-end"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateX(0) scale(1)' : 'translateX(32px) scale(0.96)',
              transition: 'opacity 0.75s ease 300ms, transform 0.75s ease 300ms',
            }}
          >
            {/* Main hero card — floating app mockup */}
            <div className="relative w-full max-w-[420px]">

              {/* Glow behind card */}
              <div className="absolute inset-4 rounded-3xl opacity-60"
                style={{ background: 'radial-gradient(circle, rgba(120,216,120,0.3) 0%, transparent 70%)', filter: 'blur(20px)' }} />

              {/* Main dashboard card */}
              <div
                className="relative rounded-3xl p-6 overflow-hidden"
                style={{
                  background: 'rgba(255,255,255,0.10)',
                  border: '1px solid rgba(255,255,255,0.20)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                {/* Card header */}
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-primary-200 text-xs font-bold uppercase tracking-widest mb-1"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}>Today's Dashboard</p>
                    <p className="text-white font-bold text-lg"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}>Namaste, Ramesh ji 🙏</p>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-primary-500 flex items-center justify-center text-xl shadow-lg">
                    🌾
                  </div>
                </div>

                {/* Stat row */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {[
                    { label: 'Wheat Price', value: '₹2,840', sub: '+₹80 today', up: true },
                    { label: 'Soil pH', value: '6.8', sub: 'Optimal', up: true },
                    { label: 'Rain in', value: '2 Days', sub: '14mm expected', up: null },
                  ].map(s => (
                    <div key={s.label}
                      className="rounded-2xl p-3 text-center"
                      style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
                      <p className="text-white font-bold text-sm leading-tight mb-0.5"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}>{s.value}</p>
                      <p className="text-primary-300 text-[10px] font-semibold leading-tight"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}>{s.label}</p>
                      <p className={`text-[10px] font-medium mt-1 ${s.up === true ? 'text-green-300' : s.up === false ? 'text-red-300' : 'text-blue-200'}`}
                        style={{ fontFamily: "'DM Sans', sans-serif" }}>{s.sub}</p>
                    </div>
                  ))}
                </div>

                {/* Mandi price list */}
                <div className="rounded-2xl p-4 mb-4"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)' }}>
                  <p className="text-primary-200 text-xs font-bold uppercase tracking-wider mb-3"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}>📊 Nearby Mandi Prices</p>
                  {[
                    { crop: 'गेहूं (Wheat)', mandi: 'Bhopal Mandi', price: '₹2,840', trend: '↑' },
                    { crop: 'सोयाबीन (Soybean)', mandi: 'Itarsi Mandi', price: '₹4,120', trend: '↑' },
                    { crop: 'मक्का (Maize)', mandi: 'Hoshangabad', price: '₹1,980', trend: '→' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b last:border-b-0"
                      style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                      <div>
                        <p className="text-white text-xs font-semibold" style={{ fontFamily: "'DM Sans', sans-serif" }}>{item.crop}</p>
                        <p className="text-primary-300 text-[10px]" style={{ fontFamily: "'DM Sans', sans-serif" }}>{item.mandi}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white text-sm font-bold" style={{ fontFamily: "'DM Sans', sans-serif" }}>{item.price}</p>
                        <p className={`text-[11px] font-bold ${item.trend === '↑' ? 'text-green-300' : 'text-yellow-200'}`}>{item.trend}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Weather strip */}
                <div className="flex items-center justify-between rounded-xl px-4 py-2.5"
                  style={{ background: 'rgba(33,133,212,0.25)', border: '1px solid rgba(33,133,212,0.3)' }}>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">⛅</span>
                    <div>
                      <p className="text-white text-xs font-bold" style={{ fontFamily: "'DM Sans', sans-serif" }}>Partly Cloudy</p>
                      <p className="text-blue-200 text-[10px]" style={{ fontFamily: "'DM Sans', sans-serif" }}>Bhopal, MP</p>
                    </div>
                  </div>
                  <p className="text-white text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>28°C</p>
                </div>
              </div>

              {/* Floating badge — top right */}
              <div
                className="absolute -top-4 -right-4 rounded-2xl px-3.5 py-2.5 shadow-xl"
                style={{
                  background: 'white',
                  animation: 'floatBadge 4s ease-in-out infinite',
                }}
              >
                <p className="text-primary-700 font-black text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>+₹620</p>
                <p className="text-primary-500 text-[10px] font-bold" style={{ fontFamily: "'DM Sans', sans-serif" }}>better price found 🎯</p>
              </div>

              {/* Floating badge — bottom left */}
              <div
                className="absolute -bottom-4 -left-4 rounded-2xl px-3.5 py-2.5 shadow-xl"
                style={{
                  background: 'linear-gradient(135deg, #f2e8d8, #fdfcf8)',
                  border: '1px solid rgba(206,170,130,0.3)',
                  animation: 'floatBadge 5s ease-in-out infinite reverse 1s',
                }}
              >
                <p className="text-earth-700 font-black text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>50,000+</p>
                <p className="text-earth-500 text-[10px] font-bold" style={{ fontFamily: "'DM Sans', sans-serif" }}>farmers trust us 🌾</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%' }}>
          <path d="M0 80 L0 40 Q360 0 720 30 Q1080 60 1440 20 L1440 80 Z" fill="#fdfcf8"/>
        </svg>
      </div>

      <style>{`
        @keyframes leafFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-16px) rotate(6deg); }
        }
        @keyframes floatBadge {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
// MARQUEE STRIP
// ─────────────────────────────────────────────────────────────────
function MarqueeStrip() {
  const items = ['🌾 Wheat ₹2,840/qtl', '🧅 Onion ₹1,240/qtl', '🍅 Tomato ₹980/qtl', '🌽 Maize ₹1,980/qtl', '🫘 Soybean ₹4,120/qtl', '🌾 Rice ₹3,200/qtl', '🥜 Groundnut ₹5,800/qtl', '🌿 Cotton ₹6,200/qtl'];
  return (
    <div className="bg-primary-700 py-3 overflow-hidden" role="marquee" aria-label="Live mandi prices ticker">
      <div className="flex gap-12 animate-marquee whitespace-nowrap" style={{ animation: 'marquee 28s linear infinite' }}>
        {[...items, ...items].map((item, i) => (
          <span key={i} className="text-primary-100 text-sm font-bold flex-shrink-0"
            style={{ fontFamily: "'DM Sans', sans-serif" }}>
            {item}
            <span className="mx-6 text-primary-400">•</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      `}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// FEATURES SECTION
// ─────────────────────────────────────────────────────────────────
function FeaturesSection() {
  return (
    <section className="py-20 lg:py-28 bg-neutral-50" id="features">
      <div className="container-app">
        <RevealSection>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-overline mb-3">What We Offer</p>
            <h2 className="text-section-title mb-4">
              Everything a Farmer Needs,{' '}
              <span className="text-primary-500">in One Place</span>
            </h2>
            <p className="text-neutral-500 leading-relaxed" style={{ fontFamily: "'Nunito', sans-serif" }}>
              From crop advisory to direct market access — KisanSaathi gives you tools that were only available to big agri-businesses, now free for every farmer.
            </p>
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <RevealSection key={f.title} delay={i * 80}>
              <div className="card card-feature h-full group cursor-default">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-2xl ${f.color} flex items-center justify-center text-2xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110`}>
                    {f.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <h3 className="font-bold text-neutral-800 text-base"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}>{f.title}</h3>
                      <span className={`badge ${f.tagColor} text-[10px]`}>{f.tag}</span>
                    </div>
                    <p className="text-neutral-500 text-sm leading-relaxed"
                      style={{ fontFamily: "'Nunito', sans-serif" }}>{f.desc}</p>
                  </div>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
// ABOUT SECTION
// ─────────────────────────────────────────────────────────────────
function AboutSection() {
  return (
    <section className="py-20 lg:py-28 overflow-hidden" id="about"
      style={{ background: 'linear-gradient(135deg, #f2e8d8 0%, #fdfcf8 50%, #f0faf0 100%)' }}>
      <div className="container-app">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left: visual */}
          <RevealSection>
            <div className="relative">
              {/* Background blob */}
              <div className="absolute -inset-8 rounded-[40px] opacity-40"
                style={{ background: 'linear-gradient(135deg, #d6f5d6, #e3ccb0)', filter: 'blur(24px)' }} />

              {/* Main card */}
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-primary-100">
                {/* Illustrated scene */}
                <div className="relative bg-gradient-to-br from-primary-700 to-primary-900 p-8 pb-0 overflow-hidden">
                  {/* Sky */}
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #1e5c96 0%, #2da832 60%, #1f8a25 100%)' }} />

                  {/* Sun */}
                  <div className="absolute top-6 right-8 w-14 h-14 rounded-full opacity-90"
                    style={{ background: 'radial-gradient(circle, #ffd700 30%, #ffa500 100%)', boxShadow: '0 0 30px rgba(255,200,0,0.5)' }} />

                  {/* Clouds */}
                  <div className="absolute top-8 left-8 opacity-80">
                    <div className="w-20 h-8 bg-white rounded-full" />
                    <div className="w-12 h-6 bg-white rounded-full -mt-4 ml-4" />
                  </div>

                  {/* Fields */}
                  <div className="relative h-48 flex items-end">
                    {/* Field rows */}
                    {[0,1,2,3,4,5].map(i => (
                      <div key={i} className="flex-1 flex flex-col justify-end items-center gap-1 pb-2">
                        {[0,1,2].map(j => (
                          <div key={j} className="w-1.5 rounded-t-full"
                            style={{ height: `${28+j*8+i%2*6}px`, background: j===2 ? '#78d878' : '#4cc44c', opacity: 0.9-j*0.1 }} />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Info card below illustration */}
                <div className="bg-white p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center text-xl">👨‍🌾</div>
                    <div>
                      <p className="font-bold text-neutral-800" style={{ fontFamily: "'DM Sans', sans-serif" }}>Founded by Farmers, for Farmers</p>
                      <p className="text-neutral-500 text-xs" style={{ fontFamily: "'Nunito', sans-serif" }}>Rooted in the villages of India</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-1 rounded-xl bg-primary-50 p-3 text-center border border-primary-100">
                      <p className="text-primary-700 font-black text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>2021</p>
                      <p className="text-primary-500 text-xs font-semibold" style={{ fontFamily: "'DM Sans', sans-serif" }}>Founded</p>
                    </div>
                    <div className="flex-1 rounded-xl bg-earth-50 p-3 text-center border border-earth-100">
                      <p className="text-earth-700 font-black text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>18+</p>
                      <p className="text-earth-500 text-xs font-semibold" style={{ fontFamily: "'DM Sans', sans-serif" }}>States</p>
                    </div>
                    <div className="flex-1 rounded-xl bg-sky-50 p-3 text-center border border-sky-100">
                      <p className="text-sky-700 font-black text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>12</p>
                      <p className="text-sky-500 text-xs font-semibold" style={{ fontFamily: "'DM Sans', sans-serif" }}>Languages</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </RevealSection>

          {/* Right: text */}
          <RevealSection delay={150}>
            <div>
              <p className="text-overline mb-3">Our Story</p>
              <h2 className="text-section-title mb-5">
                Built in the Fields,{' '}
                <span className="text-primary-500">Not Just the Office</span>
              </h2>
              <p className="text-neutral-600 leading-relaxed mb-4"
                style={{ fontFamily: "'Nunito', sans-serif" }}>
                KisanSaathi was born when our founders — children of farmers from Madhya Pradesh and Maharashtra — saw their families losing income to middlemen and information gaps. They spent 18 months in villages, learning the real problems before writing a single line of code.
              </p>
              <p className="text-neutral-600 leading-relaxed mb-8"
                style={{ fontFamily: "'Nunito', sans-serif" }}>
                Today, we serve 50,000+ farmers across 18 states — helping them get better prices, make smarter decisions, and connect directly to markets and government schemes.
              </p>

              {/* Values list */}
              <div className="flex flex-col gap-4">
                {[
                  { icon: '🎯', title: 'Mission', text: 'Double farmer income by 2030' },
                  { icon: '🌱', title: 'Vision', text: 'A prosperous, sustainable Indian agriculture' },
                  { icon: '🤝', title: 'Promise', text: 'Always free for small & marginal farmers' },
                ].map(v => (
                  <div key={v.title} className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-neutral-200 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center text-xl flex-shrink-0">{v.icon}</div>
                    <div>
                      <p className="font-bold text-neutral-800 text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>{v.title}</p>
                      <p className="text-neutral-500 text-sm" style={{ fontFamily: "'Nunito', sans-serif" }}>{v.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
// FARMER BENEFITS SECTION
// ─────────────────────────────────────────────────────────────────
function BenefitsSection() {
  return (
    <section className="py-20 lg:py-28 bg-white" id="benefits">
      <div className="container-app">
        <RevealSection>
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-overline mb-3">Why Farmers Love Us</p>
            <h2 className="text-section-title mb-4">
              Built for <span className="text-primary-500">Real Farmers</span>
              <br />in Real India
            </h2>
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {BENEFITS.map((b, i) => (
            <RevealSection key={b.title} delay={i * 100}>
              <div className="flex gap-5 p-6 rounded-3xl border border-neutral-200 bg-neutral-50 hover:border-primary-200 hover:bg-primary-50 transition-all duration-300 h-full group">
                <div className="w-14 h-14 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center text-3xl flex-shrink-0 shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-300">
                  {b.icon}
                </div>
                <div>
                  <h3 className="font-bold text-neutral-800 text-lg mb-2"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}>{b.title}</h3>
                  <p className="text-neutral-500 text-sm leading-relaxed"
                    style={{ fontFamily: "'Nunito', sans-serif" }}>{b.desc}</p>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>

        {/* Testimonials */}
        <RevealSection>
          <p className="text-overline text-center mb-8">Farmer Stories</p>
        </RevealSection>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <RevealSection key={t.name} delay={i * 100}>
              <div className="card p-6 h-full flex flex-col gap-4">
                {/* Stars */}
                <div className="flex gap-0.5">
                  {[...Array(t.rating)].map((_, j) => (
                    <span key={j} className="text-yellow-400 text-sm">★</span>
                  ))}
                </div>
                {/* Quote */}
                <p className="text-neutral-600 text-sm leading-relaxed flex-1 italic"
                  style={{ fontFamily: "'Nunito', sans-serif" }}>
                  "{t.text}"
                </p>
                {/* Author */}
                <div className="flex items-center gap-3 pt-3 border-t border-neutral-200">
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center font-bold text-primary-700 text-sm flex-shrink-0"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-neutral-800 text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>{t.name}</p>
                    <p className="text-neutral-400 text-xs" style={{ fontFamily: "'Nunito', sans-serif" }}>{t.crop} · {t.location}</p>
                  </div>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
// STATISTICS SECTION
// ─────────────────────────────────────────────────────────────────
function StatsSection() {
  return (
    <section className="py-20 lg:py-24 relative overflow-hidden" id="stats"
      style={{ background: 'linear-gradient(135deg, #0e4d12 0%, #166b1b 50%, #1f8a25 100%)' }}>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none" aria-hidden="true"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }} />

      <div className="container-app relative z-10">
        <RevealSection>
          <div className="text-center mb-14">
            <p className="text-primary-300 text-xs font-bold uppercase tracking-widest mb-3"
              style={{ fontFamily: "'DM Sans', sans-serif" }}>Impact in Numbers</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', fontWeight: 800, color: 'white', letterSpacing: '-0.02em' }}>
              Growing Together, Every Season
            </h2>
          </div>
        </RevealSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((s, i) => (
            <RevealSection key={s.label} delay={i * 100}>
              <div className="text-center p-6 rounded-3xl"
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)', backdropFilter: 'blur(8px)' }}>
                <div className="text-4xl mb-3">{s.icon}</div>
                <p className="text-white font-black mb-1"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
                  <AnimatedCounter target={s.value} suffix={s.suffix} prefix={s.prefix || ''} />
                </p>
                <p className="text-primary-200 font-semibold text-sm"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}>{s.label}</p>
              </div>
            </RevealSection>
          ))}
        </div>

        {/* Partner logos strip */}
        <RevealSection delay={200}>
          <div className="mt-16 pt-10 border-t border-white/10 text-center">
            <p className="text-primary-300 text-xs font-bold uppercase tracking-widest mb-6"
              style={{ fontFamily: "'DM Sans', sans-serif" }}>Trusted & Recognized By</p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {['ICAR', 'NABARD', 'Ministry of Agriculture', 'SFAC', 'eNAM'].map(org => (
                <div key={org}
                  className="px-5 py-2.5 rounded-xl font-bold text-sm text-primary-200"
                  style={{
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    fontFamily: "'DM Sans', sans-serif",
                  }}>
                  {org}
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
// HOW IT WORKS SECTION
// ─────────────────────────────────────────────────────────────────
function HowItWorksSection() {
  const steps = [
    { no: '01', icon: '📲', title: 'Register Free', desc: 'Sign up with your mobile number and Aadhaar. Takes less than 2 minutes.' },
    { no: '02', icon: '🌾', title: 'Add Your Farm', desc: 'Tell us your location, farm size, and crops. We personalise everything for you.' },
    { no: '03', icon: '📊', title: 'Get Live Prices', desc: 'See real-time prices from mandis near you. Pick the best market to sell at.' },
    { no: '04', icon: '💰', title: 'Sell & Earn More', desc: 'Connect directly with verified buyers. Get paid faster with better rates.' },
  ];
  return (
    <section className="py-20 lg:py-28 bg-neutral-50" id="how-it-works">
      <div className="container-app">
        <RevealSection>
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-overline mb-3">Simple Steps</p>
            <h2 className="text-section-title mb-4">
              Get Started in <span className="text-primary-500">4 Easy Steps</span>
            </h2>
            <p className="text-neutral-500" style={{ fontFamily: "'Nunito', sans-serif" }}>
              No technical knowledge required. If you can use WhatsApp, you can use KisanSaathi.
            </p>
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting dashes — desktop only */}
          <div className="hidden lg:block absolute top-10 left-[18%] right-[18%] h-px border-t-2 border-dashed border-primary-200 z-0" />

          {steps.map((step, i) => (
            <RevealSection key={step.no} delay={i * 120}>
              <div className="relative z-10 flex flex-col items-center text-center p-6 rounded-3xl bg-white border border-neutral-200 shadow-sm hover:shadow-md hover:border-primary-200 transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-primary-50 border-2 border-primary-200 flex items-center justify-center text-3xl mb-4 shadow-sm">
                  {step.icon}
                </div>
                <span className="text-xs font-black text-primary-400 uppercase tracking-widest mb-2"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}>{step.no}</span>
                <h3 className="font-bold text-neutral-800 text-base mb-2"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}>{step.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed"
                  style={{ fontFamily: "'Nunito', sans-serif" }}>{step.desc}</p>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
// CTA SECTION
// ─────────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section className="py-20 lg:py-28 bg-white" id="cta">
      <div className="container-app">
        <RevealSection>
          <div
            className="relative rounded-[32px] overflow-hidden text-center px-8 py-16 lg:py-20"
            style={{ background: 'linear-gradient(135deg, #072a09 0%, #1f8a25 40%, #2da832 80%, #4cc44c 100%)' }}
          >
            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
              <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full opacity-10"
                style={{ background: 'radial-gradient(circle, white 0%, transparent 70%)' }} />
              <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full opacity-10"
                style={{ background: 'radial-gradient(circle, white 0%, transparent 70%)' }} />

              {/* Wheat silhouettes */}
              <svg className="absolute bottom-0 left-0 h-40 opacity-10" viewBox="0 0 200 160" fill="none">
                {[0,1,2,3].map(i => (
                  <g key={i} transform={`translate(${10+i*48}, 0)`}>
                    <line x1="12" y1="160" x2="12" y2="40" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                    {[-1,0,1].map(j => (
                      <ellipse key={j} cx={12+j*8} cy={40+Math.abs(j)*10} rx="7" ry="3.5"
                        transform={`rotate(${j*22} ${12+j*8} ${40+Math.abs(j)*10})`} fill="white"/>
                    ))}
                  </g>
                ))}
              </svg>
              <svg className="absolute bottom-0 right-0 h-40 opacity-10 scale-x-[-1]" viewBox="0 0 200 160" fill="none">
                {[0,1,2,3].map(i => (
                  <g key={i} transform={`translate(${10+i*48}, 0)`}>
                    <line x1="12" y1="160" x2="12" y2="40" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                    {[-1,0,1].map(j => (
                      <ellipse key={j} cx={12+j*8} cy={40+Math.abs(j)*10} rx="7" ry="3.5"
                        transform={`rotate(${j*22} ${12+j*8} ${40+Math.abs(j)*10})`} fill="white"/>
                    ))}
                  </g>
                ))}
              </svg>
            </div>

            <div className="relative z-10 max-w-2xl mx-auto">
              <p className="text-primary-200 text-xs font-bold uppercase tracking-widest mb-4"
                style={{ fontFamily: "'DM Sans', sans-serif" }}>Start Today — It's Free</p>
              <h2
                className="text-white font-extrabold mb-5"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4.5vw, 3rem)', letterSpacing: '-0.025em', lineHeight: 1.15 }}
              >
                Join 50,000+ Farmers<br />
                <span style={{ color: '#78d878' }}>Earning More This Season</span>
              </h2>
              <p className="text-primary-100/80 text-base mb-8 max-w-lg mx-auto leading-relaxed"
                style={{ fontFamily: "'Nunito', sans-serif" }}>
                Free forever for small and marginal farmers. No hidden charges. No middlemen. Just better income and smarter farming.
              </p>

              <div className="flex flex-wrap gap-4 justify-center">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl font-bold text-primary-800 transition-all duration-250 hover:scale-105 hover:shadow-2xl text-base"
                  style={{ fontFamily: "'DM Sans', sans-serif", background: 'white', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}
                >
                  🌱 Register Free Now
                </Link>
                <Link
                  to="/marketplace"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl font-bold text-white transition-all duration-250 hover:scale-105 text-base"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    background: 'rgba(255,255,255,0.12)',
                    border: '2px solid rgba(255,255,255,0.3)',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  🛒 Browse Marketplace
                </Link>
              </div>

              {/* Social proof below CTA */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <div className="flex -space-x-2">
                  {['RP','SD','GS','AK','MP'].map((init, i) => (
                    <div key={i}
                      className="w-8 h-8 rounded-full border-2 border-primary-400 flex items-center justify-center text-xs font-bold text-primary-800 flex-shrink-0"
                      style={{ background: `hsl(${110+i*15}, 60%, 75%)`, zIndex: 5-i }}>
                      {init}
                    </div>
                  ))}
                </div>
                <p className="text-primary-100/80 text-sm" style={{ fontFamily: "'Nunito', sans-serif" }}>
                  <strong className="text-white">312 farmers</strong> joined this week
                </p>
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
// HOME PAGE (assembles all sections)
// ─────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <MarqueeStrip />
      <FeaturesSection />
      <AboutSection />
      <BenefitsSection />
      <StatsSection />
      <HowItWorksSection />
      <CTASection />
    </main>
  );
}