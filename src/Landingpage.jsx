import { useEffect, useRef, useState } from 'react'

// ── Tiny hook: triggers once when element enters viewport ──────
function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

// ── Animated counter ──────────────────────────────────────────
function Counter({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const [ref, visible] = useInView()
  useEffect(() => {
    if (!visible) return
    let start = 0
    const step = Math.ceil(end / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= end) { setCount(end); clearInterval(timer) }
      else setCount(start)
    }, 16)
    return () => clearInterval(timer)
  }, [visible, end, duration])
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

// ─────────────────────────────────────────────────────────────
export default function LandingPage() {
  return (
    <main className="overflow-x-hidden">
      <HeroSection />
      <FeaturesSection />
      <AboutSection />
      <StatisticsSection />
      <BenefitsSection />
      <CTASection />
    </main>
  )
}

// ══════════════════════════════════════════════════════════════
// 1. HERO SECTION
// ══════════════════════════════════════════════════════════════
function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800">

      {/* ── Background texture layers ── */}
      <div className="absolute inset-0 bg-dots opacity-20" aria-hidden="true" />
      <div className="absolute inset-0 bg-soil-texture opacity-30" aria-hidden="true" />

      {/* ── Glowing orbs ── */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-forest-500/20 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-leaf-400/15 blur-3xl" aria-hidden="true" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-forest-600/10 blur-3xl" aria-hidden="true" />

      {/* ── Decorative field lines ── */}
      <FieldLines />

      <div className="container-kisan relative z-10 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* ── Left: Text content ── */}
          <div className="animate-fade-up">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-pill bg-forest-800/60 border border-forest-600/50 backdrop-blur-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-leaf-400 animate-pulse" />
              <span className="font-accent text-xs text-leaf-300 tracking-wide">
                🌱 India's #1 Agri-Tech Platform
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-display font-bold leading-tight mb-6 text-white">
              <span className="block text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
                खेती को बनाएं
              </span>
              <span className="block text-5xl md:text-6xl lg:text-5xl xl:text-6xl text-gradient-green mt-1">
                आसान और
              </span>
              <span className="block text-4xl md:text-5xl lg:text-4xl xl:text-5xl text-straw-300 mt-1">
                लाभदायक
              </span>
            </h1>

            <p className="text-forest-300 text-lg leading-relaxed max-w-lg mb-8">
              Real-time mandi prices, weather forecasts, direct marketplace &amp;
              expert crop guidance — everything a modern farmer needs, in one place.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a href="/marketplace" className="btn-accent btn-lg group inline-flex items-center gap-2 justify-center">
                <span>🛒</span>
                Explore Marketplace
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="/mandi" className="btn-outline btn-lg inline-flex items-center gap-2 justify-center"
                style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)', background: 'rgba(255,255,255,0.05)' }}>
                <span>📊</span>
                Check Mandi Prices
              </a>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-6">
              {[
                { icon: '👨‍🌾', label: '2L+ Farmers' },
                { icon: '🏪', label: '500+ Mandis' },
                { icon: '⭐', label: '4.8 Rating' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-accent text-sm font-semibold text-forest-300">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Visual dashboard card ── */}
          <div className="relative animate-grow-in hidden lg:block">
            <HeroDashboardCard />
          </div>

        </div>
      </div>

      {/* ── Bottom wave ── */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-14">
          <path d="M0,40 C360,70 1080,10 1440,40 L1440,60 L0,60 Z" fill="#fdfcf7"/>
        </svg>
      </div>
    </section>
  )
}

function HeroDashboardCard() {
  return (
    <div className="relative">
      {/* Main card */}
      <div className="card-glass rounded-3xl p-6 border border-white/20 shadow-2xl"
        style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(20px)' }}>

        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="font-accent text-xs text-forest-300 uppercase tracking-widest mb-1">Today's Prices</p>
            <p className="font-display font-bold text-xl text-white">Mandi Dashboard</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-leaf-400/20 border border-leaf-400/30 flex items-center justify-center">
            <span className="text-lg">📈</span>
          </div>
        </div>

        {/* Crop prices */}
        <div className="space-y-3 mb-5">
          {[
            { crop: 'Wheat',  hindi: 'गेहूं',   price: '₹2,180', change: '+2.4%', up: true  },
            { crop: 'Paddy',  hindi: 'धान',     price: '₹1,940', change: '+1.1%', up: true  },
            { crop: 'Maize',  hindi: 'मक्का',   price: '₹1,720', change: '-0.8%', up: false },
            { crop: 'Cotton', hindi: 'कपास',    price: '₹6,450', change: '+3.2%', up: true  },
          ].map((item) => (
            <div key={item.crop} className="flex items-center justify-between p-3 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.06)' }}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-forest-700/50 flex items-center justify-center text-sm">
                  🌿
                </div>
                <div>
                  <p className="font-accent font-semibold text-sm text-white">{item.crop}</p>
                  <p className="text-xs text-forest-400">{item.hindi}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-accent font-bold text-sm text-white">{item.price}</p>
                <p className={`text-xs font-semibold ${item.up ? 'text-leaf-400' : 'text-red-400'}`}>
                  {item.change}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mini weather widget */}
        <div className="flex items-center gap-3 p-3 rounded-xl border border-sky-400/20"
          style={{ background: 'rgba(14,152,222,0.1)' }}>
          <span className="text-2xl">⛅</span>
          <div>
            <p className="font-accent text-xs text-sky-300">Today's Weather — Indore</p>
            <p className="font-accent font-bold text-sm text-white">28°C · Partly Cloudy · Good for Sowing</p>
          </div>
        </div>
      </div>

      {/* Floating badge cards */}
      <div className="absolute -top-4 -right-4 bg-leaf-400 text-forest-900 rounded-2xl px-4 py-2 shadow-lg">
        <p className="font-accent font-bold text-xs">🌾 MSP Updated</p>
        <p className="font-accent text-[10px] opacity-70">2 mins ago</p>
      </div>

      <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl px-4 py-2.5 shadow-lg">
        <p className="font-accent font-bold text-xs text-forest-700">✅ Verified Buyer</p>
        <p className="font-accent text-[10px] text-soil-500">Direct farm purchase</p>
      </div>
    </div>
  )
}

// Decorative SVG field rows
function FieldLines() {
  return (
    <div className="absolute inset-0 overflow-hidden opacity-10" aria-hidden="true">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i}
            x1="0" y1={`${(i + 1) * 8}%`}
            x2="100%" y2={`${(i + 1) * 8}%`}
            stroke="#7bcf2a" strokeWidth="1" strokeDasharray="8 16"
          />
        ))}
      </svg>
    </div>
  )
}


// ══════════════════════════════════════════════════════════════
// 2. FEATURES SECTION
// ══════════════════════════════════════════════════════════════
const FEATURES = [
  {
    icon: '📊',
    color: 'bg-forest-50 border-forest-200',
    iconBg: 'bg-forest-100',
    title: 'Live Mandi Prices',
    description: 'Real-time commodity prices from 500+ mandis across India. Never sell below market rate again.',
    tag: 'Updated every 15 mins',
  },
  {
    icon: '🛒',
    color: 'bg-sky-50 border-sky-200',
    iconBg: 'bg-sky-100',
    title: 'Direct Marketplace',
    description: 'Sell crops directly to verified buyers — no middlemen, no commission. Maximum profit for you.',
    tag: 'Zero commission',
  },
  {
    icon: '🌤️',
    color: 'bg-straw-50 border-straw-200',
    iconBg: 'bg-straw-100',
    title: 'Smart Weather Alerts',
    description: 'Hyper-local 7-day forecasts with crop-specific advisories. Plan sowing and harvesting perfectly.',
    tag: 'District-level accuracy',
  },
  {
    icon: '🌱',
    color: 'bg-earth-50 border-earth-200',
    iconBg: 'bg-earth-100',
    title: 'Crop Expert Guide',
    description: 'AI-powered advice on soil health, fertilizers, pesticides and best practices for 200+ crops.',
    tag: 'Powered by AI',
  },
  {
    icon: '🏦',
    color: 'bg-leaf-50 border-leaf-200',
    iconBg: 'bg-leaf-100',
    title: 'Kisan Credit & Loans',
    description: 'Compare and apply for government Kisan schemes, crop insurance, and farm loans in minutes.',
    tag: 'Govt. verified schemes',
  },
  {
    icon: '📱',
    color: 'bg-forest-50 border-forest-200',
    iconBg: 'bg-forest-100',
    title: 'Works in Hindi',
    description: 'Fully bilingual — Hindi and English — designed for farmers across Bharat, not just metros.',
    tag: 'हिंदी में उपलब्ध',
  },
]

function FeaturesSection() {
  const [ref, visible] = useInView()
  return (
    <section className="section-pad bg-straw-50" ref={ref}>
      <div className="container-kisan">

        {/* Header */}
        <div className={`text-center max-w-2xl mx-auto mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="badge badge-green mb-4">Everything You Need</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-soil-900 mb-4">
            One Platform,<br />
            <span className="text-gradient-green">Every Farm Need</span>
          </h2>
          <p className="text-soil-500 text-lg leading-relaxed">
            From seed to sale, KisanSaathi covers the complete farming journey with tools built for Indian farmers.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className={`
                card card-md group cursor-default border
                transition-all duration-700 ${f.color}
                ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
              `}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className={`w-12 h-12 ${f.iconBg} rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {f.icon}
              </div>
              <h3 className="font-display font-bold text-lg text-soil-900 mb-2">{f.title}</h3>
              <p className="text-soil-500 text-sm leading-relaxed mb-4">{f.description}</p>
              <span className="badge badge-green text-[10px]">{f.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


// ══════════════════════════════════════════════════════════════
// 3. ABOUT SECTION
// ══════════════════════════════════════════════════════════════
function AboutSection() {
  const [ref, visible] = useInView()
  return (
    <section className="section-pad bg-white" ref={ref}>
      <div className="container-kisan">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Visual */}
          <div className={`relative transition-all duration-700 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>

            {/* Main image card */}
            <div className="card-forest rounded-3xl p-8 border border-forest-200 relative overflow-hidden">
              {/* Decorative background */}
              <div className="absolute inset-0 bg-dots opacity-30" aria-hidden="true" />
              <div className="absolute top-0 right-0 w-40 h-40 bg-leaf-200/40 rounded-full blur-2xl" aria-hidden="true" />

              <div className="relative z-10">
                {/* Farm illustration using emoji + layout */}
                <div className="text-center mb-6">
                  <div className="text-8xl mb-2">👨‍🌾</div>
                  <div className="font-display font-bold text-xl text-forest-800">Rajan Patel</div>
                  <div className="font-accent text-sm text-soil-500">Wheat Farmer, Madhya Pradesh</div>
                </div>

                {/* Quote */}
                <blockquote className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 border border-forest-200">
                  <p className="font-body text-sm text-soil-700 italic leading-relaxed mb-3">
                    "KisanSaathi ने मेरी फसल के लिए सही दाम दिलाने में मदद की। अब मैं सीधे खरीदारों से जुड़ता हूं।"
                  </p>
                  <p className="font-accent text-xs text-forest-600 font-semibold">
                    ⭐⭐⭐⭐⭐ — Earned ₹45,000 more this season
                  </p>
                </blockquote>
              </div>
            </div>

            {/* Floating stat cards */}
            <div className="absolute -top-5 -right-5 bg-white rounded-2xl shadow-lg px-5 py-3 border border-soil-100">
              <p className="font-accent text-xs text-soil-500 mb-0.5">Avg. Extra Earnings</p>
              <p className="font-display font-bold text-2xl text-forest-600">₹38,000</p>
              <p className="font-accent text-[10px] text-leaf-500">per farmer / season</p>
            </div>

            <div className="absolute -bottom-5 -left-5 bg-forest-600 rounded-2xl shadow-lg px-5 py-3">
              <p className="font-accent text-xs text-forest-200 mb-0.5">Farmers Trust Us</p>
              <p className="font-display font-bold text-2xl text-white">2,00,000+</p>
              <p className="font-accent text-[10px] text-forest-300">across 18 states</p>
            </div>
          </div>

          {/* Right: Text */}
          <div className={`transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <span className="badge badge-leaf mb-4">About KisanSaathi</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-soil-900 mb-6 leading-tight">
              Built for India's <span className="text-gradient-harvest">14 Crore</span> Farmers
            </h2>
            <p className="text-soil-500 text-lg leading-relaxed mb-6">
              We started KisanSaathi with one mission — give every farmer access to the same market intelligence
              that large corporations have. Technology should work for the person holding the plough, not against them.
            </p>
            <p className="text-soil-500 leading-relaxed mb-8">
              Founded in 2022, we work directly with state APMCs, meteorological departments, and agri-scientists
              to bring verified, actionable data to farmers in real time — in their own language.
            </p>

            {/* Value pillars */}
            <div className="space-y-4">
              {[
                { icon: '🤝', title: 'Farmer First', desc: 'Every feature is co-designed with actual farmers from rural India.' },
                { icon: '🔒', title: 'Trusted & Verified', desc: 'All buyers, prices, and schemes are verified by our team.' },
                { icon: '🌿', title: 'Eco Committed', desc: 'We promote sustainable and organic farming practices.' },
              ].map((p) => (
                <div key={p.title} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-forest-50 transition-colors duration-200">
                  <div className="w-10 h-10 bg-forest-100 rounded-xl flex items-center justify-center text-xl flex-shrink-0">{p.icon}</div>
                  <div>
                    <p className="font-accent font-bold text-sm text-soil-900 mb-0.5">{p.title}</p>
                    <p className="font-body text-sm text-soil-500">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}


// ══════════════════════════════════════════════════════════════
// 4. STATISTICS SECTION
// ══════════════════════════════════════════════════════════════
const STATS = [
  { value: 200000, suffix: '+', label: 'Registered Farmers', icon: '👨‍🌾', color: 'text-forest-600' },
  { value: 500,    suffix: '+', label: 'Mandis Connected',   icon: '🏪', color: 'text-leaf-600'   },
  { value: 18,     suffix: '',  label: 'States Covered',     icon: '🗺️', color: 'text-earth-600'  },
  { value: 38000,  suffix: '+', label: 'Avg Extra ₹ / Farmer',icon: '💰', color: 'text-straw-600' },
  { value: 200,    suffix: '+', label: 'Crops Covered',      icon: '🌾', color: 'text-forest-600' },
  { value: 48,     suffix: '',  label: 'Hour Support',       icon: '🎧', color: 'text-sky-600'    },
]

function StatisticsSection() {
  const [ref, visible] = useInView()
  return (
    <section className="section-pad relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 gradient-harvest opacity-10" />
      <div className="absolute inset-0 bg-dots opacity-10" />

      <div className="container-kisan relative z-10">

        <div className={`text-center mb-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="badge badge-earth mb-4">Our Impact</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-soil-900 mb-3">
            Numbers That <span className="text-gradient-green">Matter</span>
          </h2>
          <p className="text-soil-500 text-lg">Real results from real farmers across India</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 lg:gap-8">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`
                card card-md text-center group
                transition-all duration-700
                ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
              `}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-3xl mb-3 group-hover:scale-125 transition-transform duration-300">
                {s.icon}
              </div>
              <div className={`font-display font-bold text-4xl md:text-5xl mb-2 ${s.color}`}>
                {visible ? <Counter end={s.value} suffix={s.suffix} /> : '0'}
              </div>
              <p className="font-accent text-xs uppercase tracking-wider text-soil-400">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


// ══════════════════════════════════════════════════════════════
// 5. FARMER BENEFITS SECTION
// ══════════════════════════════════════════════════════════════
const BENEFITS = [
  {
    step: '01',
    icon: '📱',
    title: 'Register in 2 Minutes',
    desc: 'Create your free account with just your mobile number. No documents, no waiting.',
    color: 'bg-forest-500',
  },
  {
    step: '02',
    icon: '📍',
    title: 'Set Your Location',
    desc: 'We auto-detect your district and show prices from the nearest mandis.',
    color: 'bg-leaf-500',
  },
  {
    step: '03',
    icon: '📊',
    title: 'Get Live Prices',
    desc: 'Instantly see real-time MSP and open market rates for all your crops.',
    color: 'bg-sky-500',
  },
  {
    step: '04',
    icon: '💰',
    title: 'Sell at Best Price',
    desc: 'List your crop on the marketplace and get bids from verified buyers.',
    color: 'bg-earth-500',
  },
]

function BenefitsSection() {
  const [ref, visible] = useInView()
  return (
    <section className="section-pad bg-forest-950 relative overflow-hidden" ref={ref}>
      {/* Decorative */}
      <div className="absolute inset-0 bg-dots opacity-10" aria-hidden="true" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-forest-600 to-transparent" />

      <div className="container-kisan relative z-10">

        <div className={`text-center max-w-2xl mx-auto mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="badge badge-leaf mb-4">How It Works</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            Start Earning More<br />
            <span className="text-gradient-green">in 4 Simple Steps</span>
          </h2>
          <p className="text-forest-400 text-lg">
            Thousands of farmers joined this week. It takes less than 2 minutes.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {BENEFITS.map((b, i) => (
            <div
              key={b.step}
              className={`
                relative card-dark card-md group
                transition-all duration-700
                ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
              `}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Step number */}
              <div className="font-display font-bold text-6xl text-forest-800 absolute top-4 right-5 select-none">
                {b.step}
              </div>

              {/* Icon */}
              <div className={`w-12 h-12 ${b.color} rounded-2xl flex items-center justify-center text-2xl mb-4 relative z-10 group-hover:scale-110 transition-transform duration-300`}>
                {b.icon}
              </div>

              <h3 className="font-display font-bold text-lg text-white mb-2 relative z-10">{b.title}</h3>
              <p className="text-forest-400 text-sm leading-relaxed relative z-10">{b.desc}</p>

              {/* Connector arrow (not on last) */}
              {i < BENEFITS.length - 1 && (
                <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-6 h-6 bg-forest-700 rounded-full items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M9 18l6-6-6-6" stroke="#7bcf2a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom testimonials strip */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-5 transition-all duration-700 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {[
            { name: 'Ramesh Yadav',   state: 'UP',  text: '"Mandi prices pe pehle thaga jaata tha. Ab seedha rate dekhke jaata hoon."', earn: '+₹22,000' },
            { name: 'Sunita Devi',    state: 'MP',  text: '"Weather alert se fasal bachane mein bahut madad mili. Bahut achha app hai."', earn: '+₹18,500' },
            { name: 'Karan Meena',    state: 'RJ',  text: '"Direct buyer se deal karke commission bachaya. KisanSaathi best hai!"', earn: '+₹41,000' },
          ].map((t) => (
            <div key={t.name} className="card-dark card-md border border-forest-700">
              <p className="text-forest-300 text-sm italic leading-relaxed mb-4">"{t.text}"</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-forest-500 to-leaf-400 flex items-center justify-center font-bold text-white text-xs font-accent">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-accent font-bold text-xs text-white">{t.name}</p>
                    <p className="font-accent text-[10px] text-forest-500">{t.state}</p>
                  </div>
                </div>
                <span className="badge badge-leaf text-[10px]">{t.earn} this season</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}


// ══════════════════════════════════════════════════════════════
// 6. CTA SECTION
// ══════════════════════════════════════════════════════════════
function CTASection() {
  const [ref, visible] = useInView()
  return (
    <section className="section-pad bg-straw-50" ref={ref}>
      <div className="container-kisan">
        <div className={`
          relative overflow-hidden rounded-3xl p-10 md:p-16 text-center
          bg-gradient-to-br from-forest-600 via-forest-700 to-forest-900
          transition-all duration-700
          ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
        `}>
          {/* Decorative layers */}
          <div className="absolute inset-0 bg-dots opacity-20" aria-hidden="true" />
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-leaf-400/20 rounded-full blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-forest-300/10 rounded-full blur-3xl" aria-hidden="true" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-pill bg-white/10 border border-white/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-leaf-400 animate-pulse" />
              <span className="font-accent text-xs text-leaf-300">Join 2,00,000+ farmers today</span>
            </div>

            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-5 leading-tight">
              अपनी फसल का<br />
              <span className="text-straw-300">सही दाम पाएं</span>
            </h2>

            <p className="text-forest-300 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
              Register free in 2 minutes. No paperwork. No hidden fees.
              Just better prices and a stronger future for your farm.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <a href="/register" className="btn-accent btn-xl inline-flex items-center gap-2 justify-center shadow-glow">
                🌱 Register Free — It's 100% Free
              </a>
              <a href="/marketplace" className="btn-xl inline-flex items-center gap-2 justify-center"
                style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1.5px solid rgba(255,255,255,0.3)', borderRadius: '9999px', padding: '0.875rem 2.5rem', fontFamily: "'Lato', sans-serif", fontWeight: 700 }}>
                🛒 Explore Marketplace
              </a>
            </div>

            {/* App badges */}
            <div className="flex items-center justify-center gap-6 flex-wrap">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/20">
                <span className="text-xl">📱</span>
                <div className="text-left">
                  <p className="font-accent text-[9px] text-forest-400">Download on</p>
                  <p className="font-accent font-bold text-xs text-white">Google Play</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/20">
                <span className="text-xl">🍎</span>
                <div className="text-left">
                  <p className="font-accent text-[9px] text-forest-400">Download on</p>
                  <p className="font-accent font-bold text-xs text-white">App Store</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-forest-400 text-sm font-accent">Rated</span>
                <span className="text-straw-300 font-bold text-sm font-accent">4.8 ⭐</span>
                <span className="text-forest-400 text-sm font-accent">by 50,000+ farmers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
