import { useNavigate } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page Not Found')
  const navigate = useNavigate()

  return (
    <main style={{
      minHeight: '70vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '64px 24px',
      background: '#fff',
    }}>
      <p style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.32em',
        textTransform: 'uppercase',
        color: '#b45309',
        marginBottom: 16,
      }}>
        404
      </p>

      <h1 style={{
        fontFamily: "'DM Serif Display', 'Playfair Display', serif",
        fontSize: 'clamp(36px, 6vw, 64px)',
        fontWeight: 400,
        color: '#1a0e06',
        lineHeight: 1.1,
        marginBottom: 16,
      }}>
        Page Not Found
      </h1>

      <div style={{ width: 80, height: 2, background: '#fcd34d', borderRadius: 2, marginBottom: 20 }} />

      <p style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: 16,
        fontWeight: 300,
        color: '#78716c',
        lineHeight: 1.8,
        maxWidth: 360,
        marginBottom: 40,
      }}>
        Looks like this page got lost in the sawdust. Let us help you find your way back.
      </p>

      <button
        onClick={() => navigate('/')}
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: '0.06em',
          padding: '13px 32px',
          borderRadius: 10,
          background: '#1a0e06',
          color: '#fff',
          border: 'none',
          cursor: 'pointer',
        }}
        onMouseEnter={e => e.currentTarget.style.background = '#292524'}
        onMouseLeave={e => e.currentTarget.style.background = '#1a0e06'}
      >
        Back to Home
      </button>
    </main>
  )
}
