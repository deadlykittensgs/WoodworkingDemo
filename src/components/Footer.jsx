import { Link } from 'react-router-dom'

// TODO: Replace address URL with the real shop address before launch
const MAPS_URL = 'https://maps.google.com/?q=1204+S+Peoria+Ave+Tulsa+OK+74120'

export default function Footer() {
  const links = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/quote', label: 'Get a Quote' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <footer style={{ background: '#1a0e06', color: '#fff' }}>

      {/* Main footer content */}
      <div style={{
        maxWidth: 1080,
        margin: '0 auto',
        padding: 'clamp(56px, 7vw, 80px) clamp(24px, 5vw, 64px) clamp(40px, 5vw, 56px)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 'clamp(36px, 4vw, 64px)',
      }}>

        {/* Brand col */}
        <div>
          <div style={{
            fontFamily: "'DM Serif Display', 'Playfair Display', serif",
            fontSize: 24,
            fontWeight: 400,
            color: '#fafaf9',
            lineHeight: 1.2,
            marginBottom: 10,
          }}>
            Ridge &amp; Grain<br />
            <span style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: '#b45309',
            }}>
              Woodworks
            </span>
          </div>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            fontWeight: 500,
            color: '#d6d3d1',
            lineHeight: 1.7,
            maxWidth: 220,
          }}>
            Custom handcrafted furniture and cabinetry, built to last a lifetime in Tulsa, OK.
          </p>
        </div>

        {/* Nav col */}
        <div>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: '#78716c',
            marginBottom: 20,
          }}>
            Pages
          </p>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {links.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 14,
                    fontWeight: 400,
                    color: '#c4b5a5',
                    textDecoration: 'none',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#fafaf9'}
                  onMouseLeave={e => e.currentTarget.style.color = '#c4b5a5'}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact col */}
        <div>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: '#78716c',
            marginBottom: 20,
          }}>
            Contact
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 10,
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 300,
                color: '#c4b5a5',
                textDecoration: 'none',
                lineHeight: 1.6,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#fafaf9'}
              onMouseLeave={e => e.currentTarget.style.color = '#c4b5a5'}
            >
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: 2, flexShrink: 0 }}>
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              {/* TODO: Replace with real shop street address */}
              1204 S Peoria Ave<br />Tulsa, OK 74120
            </a>
            {/* TODO: Replace with real shop email address */}
            <a
              href="mailto:hello@ridgeandgrain.com"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 300,
                color: '#c4b5a5',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#fafaf9'}
              onMouseLeave={e => e.currentTarget.style.color = '#c4b5a5'}
            >
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
              hello@ridgeandgrain.com
            </a>
            {/* TODO: Replace with real shop phone number */}
            <a
              href="tel:+19185550147"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 300,
                color: '#c4b5a5',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#fafaf9'}
              onMouseLeave={e => e.currentTarget.style.color = '#c4b5a5'}
            >
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 18.18v-.26z"/>
              </svg>
              (918) 555-0147
            </a>
          </div>
        </div>

      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid #231208' }}>
      <div style={{
        padding: '20px clamp(24px, 5vw, 64px)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        maxWidth: 1080,
        margin: '0 auto',
      }}>
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 12,
          color: '#78716c',
          fontWeight: 500,
        }}>
          &copy; {new Date().getFullYear()} Ridge &amp; Grain Woodworks. All rights reserved.
        </p>
        <div style={{ display: 'flex', gap: 20 }}>
          {/* TODO: Replace placeholder social URLs with real shop pages */}
          {[
            { href: 'https://facebook.com', label: 'Facebook' }, // TODO: real Facebook URL
            { href: 'https://instagram.com', label: 'Instagram' }, // TODO: real Instagram URL
          ].map(({ href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                color: '#78716c',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#c4b5a5'}
              onMouseLeave={e => e.currentTarget.style.color = '#78716c'}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
      </div>

    </footer>
  )
}
