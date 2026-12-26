/**
 * Custom geospatial contour backdrop and scientific micro-visualizations.
 * Pure SVG vector geometry — lightweight, crisp at any DPI, theme-aware.
 */

export function TopographicBackdrop({ className = '' }) {
  return (
    <svg
      className={`topo-backdrop ${className}`}
      viewBox="0 0 1200 600"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="currentColor" strokeWidth="1" opacity="0.22">
        <path d="M-40 480 C 180 410, 290 520, 510 430 C 710 350, 860 470, 1240 340" />
        <path d="M-40 430 C 170 360, 310 470, 520 380 C 730 290, 890 410, 1240 280" />
        <path d="M-40 380 C 190 310, 340 410, 550 320 C 750 230, 920 350, 1240 220" />
        <path d="M-40 320 C 210 250, 370 340, 590 250 C 780 170, 960 280, 1240 160" />
        <path d="M-40 260 C 230 190, 410 270, 640 190 C 820 120, 1000 210, 1240 100" />
        <ellipse cx="930" cy="190" rx="180" ry="95" transform="rotate(-12 930 190)" />
        <ellipse cx="930" cy="190" rx="125" ry="62" transform="rotate(-12 930 190)" />
        <ellipse cx="930" cy="190" rx="68" ry="32" transform="rotate(-12 930 190)" />
      </g>
      <g stroke="currentColor" strokeWidth="0.7" strokeDasharray="4 6" opacity="0.16">
        <line x1="200" y1="0" x2="200" y2="600" />
        <line x1="600" y1="0" x2="600" y2="600" />
        <line x1="1000" y1="0" x2="1000" y2="600" />
        <line x1="0" y1="200" x2="1200" y2="200" />
        <line x1="0" y1="420" x2="1200" y2="420" />
      </g>
    </svg>
  )
}

export function ThemePatternSvg({ type }) {
  if (type === 'climate') {
    return (
      <svg className="ri-pattern-svg" viewBox="0 0 180 90" fill="none" aria-hidden="true">
        <path d="M10 72 Q 45 55, 78 60 T 170 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M10 78 Q 50 68, 92 70 T 170 46" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 4" opacity="0.65" />
        <circle cx="78" cy="60" r="3.5" fill="currentColor" />
        <circle cx="132" cy="39" r="3.5" fill="currentColor" />
        <circle cx="170" cy="22" r="4" fill="currentColor" />
      </svg>
    )
  }
  if (type === 'satellite') {
    return (
      <svg className="ri-pattern-svg" viewBox="0 0 180 90" fill="none" aria-hidden="true">
        <rect x="20" y="16" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
        <rect x="52" y="16" width="24" height="24" rx="4" fill="currentColor" opacity="0.16" stroke="currentColor" strokeWidth="1.2" />
        <rect x="84" y="16" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
        <rect x="52" y="48" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
        <rect x="84" y="48" width="24" height="24" rx="4" fill="currentColor" opacity="0.22" stroke="currentColor" strokeWidth="1.2" />
        <path d="M126 66 L158 26" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="158" cy="26" r="5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    )
  }
  if (type === 'hydrology') {
    return (
      <svg className="ri-pattern-svg" viewBox="0 0 180 90" fill="none" aria-hidden="true">
        <path d="M16 58 C 46 38, 72 74, 104 48 C 128 28, 148 54, 170 36" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M16 74 C 46 54, 72 86, 104 64 C 128 46, 148 70, 170 54" stroke="currentColor" strokeWidth="1.3" opacity="0.6" strokeLinecap="round" />
        <path d="M52 20 L84 48 L118 22" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
      </svg>
    )
  }
  return (
    <svg className="ri-pattern-svg" viewBox="0 0 180 90" fill="none" aria-hidden="true">
      <circle cx="38" cy="48" r="16" stroke="currentColor" strokeWidth="1.3" opacity="0.55" />
      <circle cx="72" cy="36" r="22" stroke="currentColor" strokeWidth="1.3" opacity="0.7" />
      <circle cx="118" cy="54" r="18" fill="currentColor" opacity="0.14" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="146" cy="32" r="11" stroke="currentColor" strokeWidth="1.3" opacity="0.6" />
      <line x1="38" y1="48" x2="72" y2="36" stroke="currentColor" strokeWidth="1.1" strokeDasharray="3 3" />
      <line x1="72" y1="36" x2="118" y2="54" stroke="currentColor" strokeWidth="1.1" strokeDasharray="3 3" />
    </svg>
  )
}

export function LinkedInGlyph({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export function GitHubGlyph({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}
