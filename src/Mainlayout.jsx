import Navbar from './Navbar'
import Footer from './Footer'

// ── MainLayout — wraps every page ─────────────────────────────
// Usage: <MainLayout><YourPage /></MainLayout>
export default function MainLayout({ children, fullWidth = false }) {
  return (
    <div className="min-h-screen flex flex-col bg-straw-50">
      <Navbar />
      <div className="h-16 md:h-[72px] flex-shrink-0" aria-hidden="true" />
      <main className="flex-1 w-full">
        {fullWidth ? children : (
          <div className="container-kisan py-8 md:py-12">{children}</div>
        )}
      </main>
      <Footer />
    </div>
  )
}

// ── Container — flexible max-width wrapper ────────────────────
// size: 'sm' | 'md' | 'lg' | 'xl' | 'full'
const containerSizes = {
  sm:   'max-w-2xl',
  md:   'max-w-4xl',
  lg:   'max-w-6xl',
  xl:   'max-w-7xl',
  full: 'max-w-full',
}

export function Container({ children, size = 'xl', className = '', noPad = false }) {
  return (
    <div className={`${containerSizes[size]} mx-auto ${noPad ? '' : 'px-4 sm:px-6 lg:px-8'} ${className}`}>
      {children}
    </div>
  )
}

// ── Section — semantic vertical spacing wrapper ───────────────
export function Section({ children, className = '', id, tight = false }) {
  return (
    <section id={id} className={`${tight ? 'py-8 md:py-12' : 'py-14 md:py-20'} ${className}`}>
      {children}
    </section>
  )
}

// ── PageHeader — consistent title block for inner pages ───────
export function PageHeader({ title, subtitle, badge, actions, className = '' }) {
  return (
    <div className={`flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8 md:mb-12 ${className}`}>
      <div>
        {badge && <span className="badge badge-green mb-3 inline-flex">{badge}</span>}
        <h1 className="font-display font-bold text-3xl md:text-4xl text-soil-900 leading-tight">{title}</h1>
        {subtitle && (
          <p className="mt-2 text-soil-500 text-base md:text-lg leading-relaxed max-w-xl">{subtitle}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-3 flex-shrink-0">{actions}</div>}
    </div>
  )
}

// ── Grid — responsive column grid ────────────────────────────
const gridCols = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
}

export function Grid({ children, cols = 3, gap = 'gap-6', className = '' }) {
  return (
    <div className={`grid ${gridCols[cols]} ${gap} ${className}`}>{children}</div>
  )
}

// ── FullPageLayout — no container (landing/hero pages) ────────
export function FullPageLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-straw-50">
      <Navbar />
      <div className="h-16 md:h-[72px] flex-shrink-0" aria-hidden="true" />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
    </div>
  )
}

// ── AuthLayout — centered card for Login / Register ───────────
export function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-forest-50 via-straw-50 to-sky-50">
      <div className="flex items-center justify-center h-16 border-b border-forest-100 bg-white/80 backdrop-blur-sm">
        <a href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-forest-500 to-leaf-400 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C6.5 2 3 7 3 12c0 3.5 2 6.5 5 8l1-3c-1.5-1-2.5-3-2.5-5 0-3.5 2.5-6.5 5.5-7.5V22h2V4.5c3 1 5.5 4 5.5 7.5 0 2-1 4-2.5 5l1 3c3-1.5 5-4.5 5-8 0-5-3.5-10-9-10z" fill="white" opacity="0.9"/>
            </svg>
          </div>
          <span className="font-display font-bold text-forest-800">KisanSaathi</span>
        </a>
      </div>
      <main className="flex-1 flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-md">{children}</div>
      </main>
      <div className="text-center py-4 border-t border-soil-100">
        <p className="text-soil-400 text-xs font-accent">© {new Date().getFullYear()} KisanSaathi · Made with 🌿 for India's Farmers</p>
      </div>
    </div>
  )
}

// ── DashboardLayout — sidebar + main (future use) ─────────────
export function DashboardLayout({ sidebar, children }) {
  return (
    <div className="min-h-screen flex flex-col bg-straw-50">
      <Navbar />
      <div className="h-16 md:h-[72px] flex-shrink-0" aria-hidden="true" />
      <div className="flex flex-1 container-kisan py-8 gap-8">
        {sidebar && <aside className="hidden lg:block w-64 flex-shrink-0">{sidebar}</aside>}
        <main className="flex-1 min-w-0">{children}</main>
      </div>
      <Footer />
    </div>
  )
}
