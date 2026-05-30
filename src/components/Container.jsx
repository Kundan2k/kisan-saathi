/**
 * KisanSaathi — Reusable Container System
 *
 * Usage examples:
 *   <Container>…</Container>                     → standard centered max-width
 *   <Container size="narrow">…</Container>       → blog/form width
 *   <Container size="wide">…</Container>         → dashboard / full bleed
 *   <Section bg="green">…</Section>              → page section with spacing
 *   <PageHeader title="Mandi Prices" />          → standard page top
 *   <Grid cols={3}>…</Grid>                      → responsive grid
 *   <Stack gap={4}>…</Stack>                     → vertical stack
 */

// ─── Container ─────────────────────────────────────────────────────
/**
 * @param {'narrow'|'default'|'wide'|'full'} size
 */
export function Container({ children, size = 'default', className = '', as: Tag = 'div' }) {
  const sizes = {
    narrow:  'max-w-2xl',
    default: 'max-w-7xl',
    wide:    'max-w-screen-2xl',
    full:    'max-w-none',
  };
  return (
    <Tag
      className={`w-full mx-auto px-5 sm:px-6 lg:px-8 ${sizes[size]} ${className}`}
    >
      {children}
    </Tag>
  );
}

// ─── Section ───────────────────────────────────────────────────────
/**
 * @param {'white'|'cream'|'green'|'dark'|'transparent'} bg
 * @param {'sm'|'md'|'lg'|'xl'} spacing
 */
export function Section({ children, bg = 'transparent', spacing = 'lg', className = '', id, as: Tag = 'section' }) {
  const backgrounds = {
    white:       'bg-white',
    cream:       'bg-neutral-50',
    parchment:   'bg-neutral-100',
    green:       'bg-primary-50',
    'green-dark':'bg-gradient-to-br from-primary-800 to-primary-900',
    earth:       'bg-earth-50',
    dark:        'bg-neutral-900',
    transparent: 'bg-transparent',
  };
  const spacings = {
    none: '',
    sm:   'py-8 md:py-10',
    md:   'py-10 md:py-14',
    lg:   'py-14 md:py-20',
    xl:   'py-20 md:py-28',
  };
  return (
    <Tag id={id} className={`${backgrounds[bg]} ${spacings[spacing]} ${className}`}>
      {children}
    </Tag>
  );
}

// ─── PageHeader ────────────────────────────────────────────────────
/**
 * Standard top-of-page heading area.
 */
export function PageHeader({ title, subtitle, breadcrumb, badge, actions, className = '' }) {
  return (
    <div className={`pb-6 mb-6 border-b border-neutral-200 ${className}`}>
      {/* Breadcrumb */}
      {breadcrumb && (
        <nav aria-label="Breadcrumb" className="mb-2">
          <ol className="flex items-center gap-1.5 flex-wrap">
            {breadcrumb.map((crumb, i) => (
              <li key={i} className="flex items-center gap-1.5">
                {i > 0 && <span className="text-neutral-300 text-sm">/</span>}
                {crumb.path
                  ? <a href={crumb.path} className="text-primary-600 hover:text-primary-700 text-sm font-medium transition-colors"
                       style={{ fontFamily: "'DM Sans', sans-serif" }}>{crumb.label}</a>
                  : <span className="text-neutral-500 text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>{crumb.label}</span>
                }
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          {/* Badge / tag above title */}
          {badge && (
            <span className="badge badge-green mb-2">{badge}</span>
          )}
          <h1
            className="text-neutral-800 font-bold leading-tight"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="text-neutral-500 mt-1.5 text-sm leading-relaxed max-w-xl"
               style={{ fontFamily: "'Nunito', sans-serif" }}>
              {subtitle}
            </p>
          )}
        </div>
        {/* Action buttons slot */}
        {actions && (
          <div className="flex items-center gap-2 flex-shrink-0">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Grid ──────────────────────────────────────────────────────────
/**
 * @param {1|2|3|4|5|6|'auto'} cols  - column count
 * @param {1|2|3|4|5|6|8|10|12} gap - gap size (Tailwind units)
 */
export function Grid({ children, cols = 3, gap = 6, className = '' }) {
  const colMap = {
    1:    'grid-cols-1',
    2:    'grid-cols-1 sm:grid-cols-2',
    3:    'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4:    'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    5:    'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
    6:    'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6',
    auto: 'grid-cols-[repeat(auto-fill,minmax(240px,1fr))]',
  };
  return (
    <div className={`grid ${colMap[cols]} gap-${gap} ${className}`}>
      {children}
    </div>
  );
}

// ─── Stack ─────────────────────────────────────────────────────────
/**
 * Vertical flex stack with consistent gap.
 */
export function Stack({ children, gap = 4, className = '', as: Tag = 'div', align = 'stretch' }) {
  const alignMap = {
    start:   'items-start',
    center:  'items-center',
    end:     'items-end',
    stretch: 'items-stretch',
  };
  return (
    <Tag className={`flex flex-col gap-${gap} ${alignMap[align]} ${className}`}>
      {children}
    </Tag>
  );
}

// ─── Inline ────────────────────────────────────────────────────────
/**
 * Horizontal flex row with wrapping.
 */
export function Inline({ children, gap = 3, align = 'center', justify = 'start', wrap = true, className = '' }) {
  const alignMap   = { start:'items-start', center:'items-center', end:'items-end', stretch:'items-stretch' };
  const justifyMap = { start:'justify-start', center:'justify-center', end:'justify-end', between:'justify-between', around:'justify-around' };
  return (
    <div className={`flex ${wrap ? 'flex-wrap' : ''} gap-${gap} ${alignMap[align]} ${justifyMap[justify]} ${className}`}>
      {children}
    </div>
  );
}

// ─── Divider ───────────────────────────────────────────────────────
export function Divider({ label, color = 'default', className = '' }) {
  const colors = {
    default: 'border-neutral-200',
    green:   'border-primary-200',
    strong:  'border-neutral-300',
  };
  if (!label) {
    return <hr className={`border-t ${colors[color]} ${className}`} />;
  }
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <hr className={`flex-1 border-t ${colors[color]}`} />
      <span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider px-1"
            style={{ fontFamily: "'DM Sans', sans-serif" }}>
        {label}
      </span>
      <hr className={`flex-1 border-t ${colors[color]}`} />
    </div>
  );
}

// ─── Card wrapper shorthand ────────────────────────────────────────
export function Card({ children, variant = 'default', hover = false, padding = 'md', className = '' }) {
  const variants = {
    default:  'card',
    outlined: 'card card-outlined',
    green:    'card card-green',
    earth:    'card card-earth',
    elevated: 'card card-elevated',
    stat:     'card-stat',
  };
  const paddings = {
    none: '',
    sm:   'p-4',
    md:   'p-6',
    lg:   'p-8',
  };
  return (
    <div className={`${variants[variant]} ${paddings[padding]} ${hover ? 'card-hover cursor-pointer' : ''} ${className}`}>
      {children}
    </div>
  );
}