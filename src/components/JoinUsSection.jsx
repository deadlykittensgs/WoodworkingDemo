import { useNavigate } from 'react-router-dom'

const BANNER_IMG = '/images/banner.jpg'

export default function JoinUsSection() {
  const navigate = useNavigate()

  return (
    <section style={{ position: 'relative', overflow: 'hidden', minHeight: 'clamp(380px, 55vw, 580px)' }}>

      {/* Background photo */}
      <img
        src={BANNER_IMG}
        alt="Beautifully finished custom wood dining table in a warm home"
        loading="lazy"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      />

      {/* Dark overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, rgba(26,14,6,0.88) 0%, rgba(26,14,6,0.65) 60%, rgba(26,14,6,0.45) 100%)',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        height: '100%',
        minHeight: 'clamp(380px, 55vw, 580px)',
        padding: 'clamp(56px, 8vw, 96px) clamp(32px, 8vw, 100px)',
        maxWidth: 720,
      }}>

        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.34em',
          textTransform: 'uppercase',
          color: '#b45309',
          marginBottom: 20,
        }}>
          The Ridge &amp; Grain Promise
        </p>

        <h2 style={{
          fontFamily: "'DM Serif Display', 'Playfair Display', serif",
          fontSize: 'clamp(28px, 4.5vw, 56px)',
          fontWeight: 400,
          color: '#fafaf9',
          lineHeight: 1.1,
          marginBottom: 24,
        }}>
          "We don't ship flat-pack.<br />
          We build your piece,<br />
          and we deliver it."
        </h2>

        <div style={{ width: 80, height: 2, background: '#b45309', borderRadius: 2, marginBottom: 24 }} />

        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 'clamp(14px, 1.6vw, 16px)',
          fontWeight: 300,
          color: 'rgba(250,250,249,0.7)',
          lineHeight: 1.85,
          maxWidth: 480,
          marginBottom: 36,
        }}>
          Every order includes local delivery and white-glove installation in the Tulsa metro. We are not done until it is exactly right in your home.
        </p>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button
            onClick={() => navigate('/quote')}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '0.05em',
              padding: '13px 28px',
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
            Start a Project
          </button>
          <button
            onClick={() => navigate('/contact')}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: '0.05em',
              padding: '13px 28px',
              borderRadius: 10,
              background: 'transparent',
              color: 'rgba(250,250,249,0.7)',
              border: '1px solid rgba(250,250,249,0.2)',
              cursor: 'pointer',
              transition: 'border-color 0.2s, color 0.2s, transform 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(250,250,249,0.5)'; e.currentTarget.style.color = '#fafaf9'; e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(250,250,249,0.2)'; e.currentTarget.style.color = 'rgba(250,250,249,0.7)'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  )
}
