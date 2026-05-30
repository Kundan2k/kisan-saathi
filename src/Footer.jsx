const FOOTER_LINKS = {
  Platform: [
    { label: 'Marketplace',    href: '/marketplace' },
    { label: 'Mandi Prices',   href: '/mandi' },
    { label: 'Weather',        href: '/weather' },
    { label: 'Crop Guide',     href: '/crops' },
  ],
  Company: [
    { label: 'About Us',       href: '/about' },
    { label: 'Blog',           href: '/blog' },
    { label: 'Careers',        href: '/careers' },
    { label: 'Contact',        href: '/contact' },
  ],
  Support: [
    { label: 'Help Center',    href: '/help' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Use',   href: '/terms' },
    { label: 'Sitemap',        href: '/sitemap' },
  ],
}

const SOCIAL = [
  {
    label: 'Twitter',
    href: '#',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
  },
  {
    label: 'Facebook',
    href: '#',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>,
  },
  {
    label: 'YouTube',
    href: '#',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>,
  },
  {
    label: 'WhatsApp',
    href: '#',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>,
  },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-forest-900 text-white">
      {/* Wave divider */}
      <div className="w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-10" aria-hidden="true">
          <path d="M0,20 C360,40 1080,0 1440,20 L1440,0 L0,0 Z" fill="#fdfcf7"/>
        </svg>
      </div>

      <div className="container-kisan pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-10 border-b border-forest-700">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-forest-400 to-leaf-400 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C6.5 2 3 7 3 12c0 3.5 2 6.5 5 8l1-3c-1.5-1-2.5-3-2.5-5 0-3.5 2.5-6.5 5.5-7.5V22h2V4.5c3 1 5.5 4 5.5 7.5 0 2-1 4-2.5 5l1 3c3-1.5 5-4.5 5-8 0-5-3.5-10-9-10z" fill="white" opacity="0.9"/>
                </svg>
              </div>
              <div>
                <div className="font-display font-bold text-xl">KisanSaathi</div>
                <div className="font-accent text-[10px] tracking-widest uppercase text-forest-300">खेत का साथी</div>
              </div>
            </div>

            <p className="text-forest-300 text-sm leading-relaxed max-w-xs mb-6">
              Empowering India's farmers with real-time market prices, weather insights,
              and a direct marketplace — all in one platform.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-pill bg-forest-800 border border-forest-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-leaf-400 animate-pulse" />
              <span className="font-accent text-xs text-forest-300">🌱 Sustainable Agri-Tech</span>
            </div>

            <div className="flex items-center gap-2">
              {SOCIAL.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center bg-forest-800 text-forest-400 hover:bg-forest-600 hover:text-white transition-all duration-200 hover:scale-110">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-accent font-bold text-xs tracking-widest uppercase text-forest-400 mb-4">{section}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-sm text-forest-300 hover:text-white transition-colors duration-200 hover:translate-x-1 inline-block">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-forest-500 text-xs font-accent">© {year} KisanSaathi. Made with 🌿 for India's Farmers.</p>
          <div className="flex items-center gap-1.5 text-forest-500 text-xs font-accent">
            <span className="w-2 h-2 rounded-full bg-leaf-400" />
            All systems operational
          </div>
          <div className="flex items-center gap-4">
            {['Privacy','Terms','Sitemap'].map((t) => (
              <a key={t} href={`/${t.toLowerCase()}`} className="text-forest-500 hover:text-forest-300 text-xs font-accent transition-colors">{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
