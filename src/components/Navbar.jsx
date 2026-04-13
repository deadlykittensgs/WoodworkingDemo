import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function IconFacebook() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[22px] h-[22px]">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function IconInstagram({ gradient = false }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px]">
      {gradient && (
        <defs>
          <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#feda75" />
            <stop offset="25%"  stopColor="#fa7e1e" />
            <stop offset="50%"  stopColor="#d62976" />
            <stop offset="75%"  stopColor="#962fbf" />
            <stop offset="100%" stopColor="#4f5bd5" />
          </linearGradient>
        </defs>
      )}
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"
        stroke={gradient ? 'url(#ig-grad)' : 'currentColor'} />
      <circle cx="12" cy="12" r="4"
        stroke={gradient ? 'url(#ig-grad)' : 'currentColor'} />
      <circle cx="17.5" cy="6.5" r="1"
        fill={gradient ? '#d62976' : 'currentColor'} stroke="none" />
    </svg>
  )
}

export default function Navbar() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [igHovered, setIgHovered] = useState(false)

  const links = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/quote', label: 'Get a Quote' },
    { to: '/contact', label: 'Contact' },
  ]

  // TODO: Replace these placeholder URLs with the real shop social media pages
  const socialLinks = [
    { href: 'https://facebook.com', label: 'Facebook', icon: <IconFacebook /> }, // TODO: real Facebook URL
    { href: 'https://instagram.com', label: 'Instagram', icon: <IconInstagram /> }, // TODO: real Instagram URL
  ]

  return (
    <nav
      className="sticky top-0 z-50 bg-white border-b border-stone-100"
      style={{ boxShadow: '0 1px 12px rgba(0,0,0,0.06)' }}
    >
      {/* ── Main bar ── */}
      <div
        className="flex items-center justify-between"
        style={{ padding: 'clamp(16px, 3vw, 22px) clamp(20px, 4vw, 32px)' }}
      >
        {/* Brand */}
        <Link
          to="/"
          style={{ fontFamily: "'DM Serif Display', 'Playfair Display', serif", lineHeight: 1 }}
        >
          <div className="text-[26px] md:text-[32px] text-stone-900 font-normal tracking-tight">
            Ridge &amp; Grain
          </div>
          <div
            className="text-[11px] font-semibold tracking-[0.35em] uppercase mt-1"
            style={{ fontFamily: "'Inter', sans-serif", color: '#b45309' }}
          >
            Woodworks
          </div>
        </Link>

        {/* Desktop right side */}
        <div className="hidden md:flex items-center" style={{ gap: '48px' }}>
          {/* Nav links */}
          <ul className="flex items-center" style={{ gap: '40px', listStyle: 'none' }}>
            {links.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  className={`relative text-[13px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 group ${
                    location.pathname === to
                      ? 'text-amber-700'
                      : 'text-stone-500 hover:text-stone-900'
                  }`}
                >
                  {label}
                  <span
                    className={`absolute left-0 -bottom-1 h-px transition-all duration-300 ${
                      location.pathname === to ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                    style={{ background: '#b45309' }}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Divider */}
          <div style={{ width: 1, height: 20, background: '#e7e5e4' }} />

          {/* Social icons */}
          <div className="flex items-center" style={{ gap: '20px' }}>
            {socialLinks.map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`transition-all duration-200 hover:scale-110 ${label === 'Instagram' ? '' : 'text-slate-400 hover:text-amber-700'}`}
                style={label === 'Instagram' ? { color: igHovered ? 'transparent' : '#a8a29e' } : {}}
                onMouseEnter={() => { if (label === 'Instagram') setIgHovered(true) }}
                onMouseLeave={() => { if (label === 'Instagram') setIgHovered(false) }}
              >
                {label === 'Instagram' ? <IconInstagram gradient={igHovered} /> : icon}
              </a>
            ))}
          </div>
        </div>

        {/* Mobile right side: social + hamburger */}
        <div className="flex md:hidden items-center" style={{ gap: '20px' }}>
          {socialLinks.map(({ href, label, icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={`transition-colors duration-200 ${label === 'Instagram' ? '' : 'text-slate-400 hover:text-amber-700'}`}
              onMouseEnter={() => { if (label === 'Instagram') setIgHovered(true) }}
              onMouseLeave={() => { if (label === 'Instagram') setIgHovered(false) }}
            >
              {label === 'Instagram' ? <IconInstagram gradient={igHovered} /> : icon}
            </a>
          ))}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            style={{ position: 'relative', width: 44, height: 44, background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <span style={{ position: 'relative', width: 24, height: 16, display: 'block' }}>
            <span style={{
              position: 'absolute', left: 0, top: 0,
              width: 24, height: 2, borderRadius: 2, background: '#44403c',
              transformOrigin: 'center',
              transform: menuOpen ? 'translateY(7px) rotate(45deg)' : 'none',
              transition: 'transform 0.3s ease',
            }} />
            <span style={{
              position: 'absolute', left: 0, top: 7,
              width: 24, height: 2, borderRadius: 2, background: '#44403c',
              opacity: menuOpen ? 0 : 1,
              transition: 'opacity 0.2s ease',
            }} />
            <span style={{
              position: 'absolute', left: 0, top: 14,
              width: 24, height: 2, borderRadius: 2, background: '#44403c',
              transformOrigin: 'center',
              transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none',
              transition: 'transform 0.3s ease',
            }} />
            </span>
          </button>
        </div>
      </div>

      {/* ── Mobile dropdown ── */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: menuOpen ? 320 : 0 }}
      >
        <ul
          className="flex flex-col border-t border-stone-100"
          style={{ padding: '20px 32px 28px', gap: 0, listStyle: 'none' }}
        >
          {links.map(({ to, label }) => (
            <li key={to} style={{ borderBottom: '1px solid #f5f5f4' }}>
              <Link
                to={to}
                onClick={() => setMenuOpen(false)}
                style={{ fontFamily: "'Inter', sans-serif", padding: '14px 0', display: 'block' }}
                className={`text-[13px] font-medium uppercase tracking-[0.18em] transition-colors ${
                  location.pathname === to ? 'text-amber-700' : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
