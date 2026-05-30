import { useState, useEffect, useRef } from 'react'

const NAV_LINKS = [
  { label: 'Home',         href: '/',            icon: '🌾' },
  { label: 'Marketplace',  href: '/marketplace',  icon: '🛒' },
  { label: 'Mandi Prices', href: '/mandi',        icon: '📊' },
  { label: 'Weather',      href: '/weather',      icon: '🌤️' },
]

export default function Navbar() {
  const [menuOpen,   setMenuOpen]   = useState(false)
  const [scrolled,   setScrolled]   = useState(false)
  const [activeLink, setActiveLink] = useState('/')
  const menuRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setMenuOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-300
          ${scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-forest-100'
            : 'bg-white/80 backdrop-blur-sm'}
        `}
      >
        <div className="container-kisan">
          <nav className="flex items-center justify-between h-16 md:h-[72px]" ref={menuRef}>

            {/* Logo */}
            <a href="/" className="flex items-center gap-2.5 group" onClick={() => setActiveLink('/')}>
              <div className="
                w-9 h-9 rounded-xl flex items-center justify-center
                bg-gradient-to-br from-forest-500 to-leaf-400
                shadow-md group-hover:shadow-glow transition-all duration-300 group-hover:scale-105
              ">
                <LeafIcon />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-lg text-forest-800 group-hover:text-forest-600 transition-colors duration-200">
                  KisanSaathi
                </span>
                <span className="font-accent text-[10px] tracking-widest uppercase text-soil-400">
                  खेत का साथी
                </span>
              </div>
            </a>

            {/* Desktop Links */}
            <ul className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setActiveLink(link.href)}
                    className={`
                      relative px-4 py-2 rounded-pill font-accent font-semibold text-sm
                      transition-all duration-200
                      ${activeLink === link.href
                        ? 'text-forest-600 bg-forest-50'
                        : 'text-soil-600 hover:text-forest-600 hover:bg-forest-50'}
                    `}
                  >
                    {link.label}
                    {activeLink === link.href && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-forest-500" />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            {/* Desktop Auth */}
            <div className="hidden md:flex items-center gap-2">
              <a href="/login"    className="btn-ghost btn-sm text-sm px-4 py-2">Login</a>
              <a href="/register" className="btn-primary btn-sm text-sm px-5 py-2">Register Free</a>
            </div>

            {/* Hamburger */}
            <button
              className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-xl hover:bg-forest-50 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-400"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span className={`block w-5 h-0.5 bg-soil-700 rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-soil-700 rounded-full transition-all duration-200 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-soil-700 rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>

          </nav>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-forest-200 to-transparent" />
      </header>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-forest-900/50 backdrop-blur-sm transition-opacity duration-300 ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setMenuOpen(false)}
        />
        {/* Drawer panel */}
        <div className={`absolute top-0 right-0 h-full w-72 max-w-[85vw] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-soil-100">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-forest-500 to-leaf-400 flex items-center justify-center">
                <LeafIcon size={14} />
              </div>
              <span className="font-display font-bold text-forest-800">KisanSaathi</span>
            </div>
            <button onClick={() => setMenuOpen(false)} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-soil-100 transition-colors" aria-label="Close menu">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M12 4L4 12M4 4l8 8" stroke="#88837b" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          {/* Links */}
          <ul className="flex flex-col px-4 py-4 gap-1 flex-1">
            {NAV_LINKS.map((link, i) => (
              <li key={link.href} style={{ animationDelay: `${i * 50}ms` }}>
                <a
                  href={link.href}
                  onClick={() => { setActiveLink(link.href); setMenuOpen(false) }}
                  className={`
                    flex items-center gap-3 px-4 py-3.5 rounded-xl font-accent font-semibold text-sm
                    transition-all duration-200
                    ${activeLink === link.href
                      ? 'bg-forest-50 text-forest-700 border border-forest-200'
                      : 'text-soil-700 hover:bg-soil-50'}
                  `}
                >
                  <span className="text-base">{link.icon}</span>
                  {link.label}
                  {activeLink === link.href && (
                    <span className="ml-auto w-2 h-2 rounded-full bg-forest-500" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Auth */}
          <div className="px-6 pb-8 pt-4 border-t border-soil-100 flex flex-col gap-3">
            <a href="/login"    className="btn-outline btn-md text-center text-sm">Login</a>
            <a href="/register" className="btn-primary btn-md text-center text-sm">Register Free 🌱</a>
          </div>
        </div>
      </div>
    </>
  )
}

function LeafIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2C6.5 2 3 7 3 12c0 3.5 2 6.5 5 8l1-3c-1.5-1-2.5-3-2.5-5 0-3.5 2.5-6.5 5.5-7.5V22h2V4.5c3 1 5.5 4 5.5 7.5 0 2-1 4-2.5 5l1 3c3-1.5 5-4.5 5-8 0-5-3.5-10-9-10z" fill="white" opacity="0.9"/>
    </svg>
  )
}
