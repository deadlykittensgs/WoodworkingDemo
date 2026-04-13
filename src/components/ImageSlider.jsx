import { useNavigate } from 'react-router-dom'

const HERO_IMG = '/images/hero.jpg'

export default function ImageSlider() {
  const navigate = useNavigate()

  return (
    <div className="hero-split">

      {/* ── Left panel: dark text ── */}
      <div className="hero-left">

        {/* TODO: Replace city name and founding year with real info */}
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.36em',
          textTransform: 'uppercase',
          color: '#b45309',
          marginBottom: 16,
        }}>
          Tulsa, Oklahoma · Est. 2011
        </p>

        <h1 style={{
          fontFamily: "'DM Serif Display', 'Playfair Display', serif",
          fontSize: 'clamp(32px, 4vw, 60px)',
          fontWeight: 400,
          color: '#fafaf9',
          lineHeight: 1.1,
          marginBottom: 16,
        }}>
          Where Every<br />
          Piece Tells<br />
          a Story.
        </h1>

        <div style={{ width: 80, height: 2, background: '#b45309', borderRadius: 2, marginBottom: 16 }} />

        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 'clamp(13px, 1.3vw, 15px)',
          fontWeight: 500,
          color: '#d6d3d1',
          lineHeight: 1.7,
          maxWidth: 340,
          marginBottom: 24,
        }}>
          Handcrafted furniture, cabinetry, and built-ins made from solid hardwood — designed around your space, built to last decades.
        </p>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 28 }}>
          <button
            onClick={() => navigate('/quote')}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '0.06em',
              padding: '12px 26px',
              borderRadius: 10,
              background: '#b45309',
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
              transition: 'background 0.2s, transform 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#92400e'; e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#b45309'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            Get a Free Quote
          </button>
          <button
            onClick={() => navigate('/about')}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: '0.06em',
              padding: '12px 26px',
              borderRadius: 10,
              background: 'transparent',
              color: '#c4b5a5',
              border: '1px solid #44403c',
              cursor: 'pointer',
              transition: 'border-color 0.2s, color 0.2s, transform 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#78716c'; e.currentTarget.style.color = '#fafaf9'; e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#44403c'; e.currentTarget.style.color = '#c4b5a5'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            Our Story
          </button>
        </div>

        {/* Stats row */}
        <div style={{
          display: 'flex',
          borderTop: '1px solid #292524',
          paddingTop: 20,
        }}>
          {/* TODO: Replace stat numbers with real figures (years in business, pieces built, etc.) */}
          {[
            { num: '13+', label: 'Years' },
            { num: '400+', label: 'Pieces Built' },
            { num: '100%', label: 'Solid Hardwood' },
          ].map(({ num, label }, i) => (
            <div key={label} style={{
              flex: 1,
              paddingRight: 12,
              borderRight: i < 2 ? '1px solid #292524' : 'none',
              marginRight: i < 2 ? 12 : 0,
            }}>
              <div style={{
                fontFamily: "'DM Serif Display', 'Playfair Display', serif",
                fontSize: 22,
                fontWeight: 400,
                color: '#fafaf9',
                lineHeight: 1,
                marginBottom: 3,
              }}>
                {num}
              </div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 10,
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#78716c',
              }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right panel: photo ── */}
      <div className="hero-right">
        <img
          src={HERO_IMG}
          alt="Custom crafted chair against a clean background"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center center',
            display: 'block',
          }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, rgba(26,14,6,0.2) 0%, transparent 25%)',
        }} />

        {/* Floating badge — desktop only */}
        <div className="hero-badge">
          <div style={{
            fontFamily: "'DM Serif Display', 'Playfair Display', serif",
            fontSize: 15,
            color: '#fafaf9',
            marginBottom: 2,
          }}>
            Free Consultation
          </div>
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 10,
            fontWeight: 600,
            color: '#b45309',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}>
            No commitment required
          </div>
        </div>
      </div>
    </div>
  )
}
