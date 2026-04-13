// TODO: Replace address, map search URL, and embed URL with real shop address before launch
const ADDRESS = '1204 S Peoria Ave, Tulsa, OK 74120'
const MAPS_SEARCH = 'https://maps.google.com/?q=1204+S+Peoria+Ave+Tulsa+OK+74120'
const EMBED_URL = 'https://maps.google.com/maps?q=Tulsa+OK&t=m&z=15&ie=UTF8&iwloc=B&output=embed'

export default function MapSection() {
  return (
    <section style={{ background: '#fdf8f2', padding: 'clamp(64px, 8vw, 96px) clamp(24px, 5vw, 64px)' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: '#a8a29e',
            marginBottom: 14,
          }}>
            Find Us
          </p>
          <h2 style={{
            fontFamily: "'DM Serif Display', 'Playfair Display', serif",
            fontSize: 'clamp(30px, 4vw, 44px)',
            fontWeight: 400,
            color: '#1c1917',
            lineHeight: 1.15,
            marginBottom: 16,
          }}>
            Visit the Shop
          </h2>

          {/* Clickable address */}
          <a
            href={MAPS_SEARCH}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              fontFamily: "'Inter', sans-serif",
              fontSize: 15,
              fontWeight: 400,
              color: '#57534e',
              textDecoration: 'none',
              padding: '8px 16px',
              borderRadius: 8,
              border: '1px solid #e7d5c4',
              background: '#fff',
              transition: 'border-color 0.2s, color 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#b45309'; e.currentTarget.style.color = '#1c1917' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#e7d5c4'; e.currentTarget.style.color = '#57534e' }}
          >
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            {ADDRESS}
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#a8a29e', flexShrink: 0 }}>
              <path d="M7 17L17 7M7 7h10v10"/>
            </svg>
          </a>
        </div>

        {/* Map embed */}
        <div style={{
          borderRadius: 16,
          overflow: 'hidden',
          boxShadow: '0 4px 24px rgba(26,14,6,0.08)',
          border: '1px solid #e7d5c4',
          height: 'clamp(280px, 45vw, 460px)',
          position: 'relative',
          background: '#e7e5e4',
        }}>
          <iframe
            title="Ridge & Grain Woodworks — Tulsa, OK"
            src={EMBED_URL}
            width="100%"
            height="100%"
            style={{ border: 0, display: 'block' }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Bottom row: hours + open in maps */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          marginTop: 20,
          padding: '16px 20px',
          borderRadius: 12,
          background: '#fff',
          border: '1px solid #f5ede4',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#57534e', fontWeight: 500 }}>
                {/* TODO: Replace with real shop hours */}
                Mon–Fri 8:00 AM – 5:00 PM
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 18.18v-.26z"/>
              </svg>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#57534e', fontWeight: 500 }}>
                {/* TODO: Replace with real shop phone number */}
                (918) 555-0147
              </span>
            </div>
          </div>

          <a
            href={MAPS_SEARCH}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 600,
              color: '#b45309',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              letterSpacing: '0.02em',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = '#92400e'}
            onMouseLeave={e => e.currentTarget.style.color = '#b45309'}
          >
            Open in Google Maps
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M7 7h10v10"/>
            </svg>
          </a>
        </div>

      </div>
    </section>
  )
}
