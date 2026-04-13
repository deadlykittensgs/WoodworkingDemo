import { useNavigate } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'
import { IconBox, IconHammer, IconRuler, IconTree } from '../components/Icons'

const steps = [
  { num: '01', title: 'Reach Out', desc: 'Fill out the form below or call us. Tell us what you have in mind — even a rough idea is enough to start.' },
  { num: '02', title: 'Free Consult', desc: 'We schedule an in-home visit or video call to take measurements and understand your space and style.' },
  { num: '03', title: 'Written Quote', desc: 'You get a detailed written estimate with material choices, timeline, and total cost — no surprises.' },
  { num: '04', title: 'We Build It', desc: 'Once you approve, we get to work. We keep you updated throughout and deliver when it is ready.' },
]

const projectTypes = [
  {
    Icon: IconHammer,
    name: 'Custom Furniture',
    examples: 'Dining tables · Coffee tables · Bed frames · Benches · Chairs',
    accent: '#b45309',
    bg: '#fef3c7',
  },
  {
    Icon: IconBox,
    name: 'Kitchen Cabinetry',
    examples: 'Kitchen cabinets · Bathroom vanities · Laundry room storage',
    accent: '#92400e',
    bg: '#fde68a',
  },
  {
    Icon: IconRuler,
    name: 'Built-ins & Shelving',
    examples: 'Bookcases · Entertainment centers · Mudroom units · Home offices',
    accent: '#78350f',
    bg: '#fcd34d',
  },
  {
    Icon: IconTree,
    name: 'Outdoor Projects',
    examples: 'Pergolas · Decks · Outdoor dining sets · Garden benches',
    accent: '#b45309',
    bg: '#fef3c7',
  },
]

const label = {
  fontFamily: "'Inter', sans-serif",
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: '0.32em',
  textTransform: 'uppercase',
  color: '#a8a29e',
}

export default function Quote() {
  const navigate = useNavigate()
  usePageTitle('Get a Quote')

  return (
    <main style={{ minHeight: '100vh', background: '#fff' }}>

      {/* ── Page header ── */}
      <div style={{ background: '#1a0e06', padding: 'clamp(56px, 8vw, 80px) clamp(24px, 5vw, 80px)' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          <p style={{ ...label, color: '#b45309', marginBottom: 14 }}>Start Your Project</p>
          <h1 style={{
            fontFamily: "'DM Serif Display', 'Playfair Display', serif",
            fontSize: 'clamp(36px, 5vw, 60px)',
            fontWeight: 400,
            color: '#fafaf9',
            lineHeight: 1.1,
            marginBottom: 16,
          }}>
            Get a Free Quote.
          </h1>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(14px, 1.6vw, 17px)',
            fontWeight: 500,
            color: '#d6d3d1',
            lineHeight: 1.8,
            maxWidth: 480,
          }}>
            No obligation. Tell us what you need and we will follow up with a written estimate within two business days.
          </p>
        </div>
      </div>

      {/* ── How it works steps ── */}
      <section style={{ background: '#fff', padding: 'clamp(56px, 7vw, 80px) clamp(24px, 5vw, 80px)' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={{ ...label, marginBottom: 14 }}>The Process</p>
            <h2 style={{
              fontFamily: "'DM Serif Display', 'Playfair Display', serif",
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              fontWeight: 400,
              color: '#1c1917',
            }}>
              Simple from Start to Finish
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 0,
            position: 'relative',
          }}>
            {/* Connecting line — desktop only */}
            <div style={{
              position: 'absolute',
              top: 22,
              left: '12.5%',
              right: '12.5%',
              height: 1,
              background: '#f0e6d8',
              zIndex: 0,
            }} className="steps-line" />

            {steps.map(({ num, title, desc }) => (
              <div key={num} style={{ textAlign: 'center', padding: 'clamp(16px, 2vw, 24px)', position: 'relative', zIndex: 1 }}>
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: '#1a0e06',
                  color: '#fafaf9',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 13,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                }}>
                  {num}
                </div>
                <h3 style={{
                  fontFamily: "'DM Serif Display', 'Playfair Display', serif",
                  fontSize: 18,
                  fontWeight: 400,
                  color: '#1c1917',
                  marginBottom: 10,
                }}>
                  {title}
                </h3>
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 13,
                  fontWeight: 300,
                  color: '#78716c',
                  lineHeight: 1.75,
                  maxWidth: 200,
                  margin: '0 auto',
                }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Project type cards ── */}
      <section style={{ background: '#fdf8f2', padding: 'clamp(56px, 7vw, 80px) clamp(24px, 5vw, 80px)' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div style={{ marginBottom: 40 }}>
            <p style={{ ...label, marginBottom: 14 }}>What We Build</p>
            <h2 style={{
              fontFamily: "'DM Serif Display', 'Playfair Display', serif",
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              fontWeight: 400,
              color: '#1c1917',
            }}>
              Choose Your Project
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {projectTypes.map((pt) => (
              <div
                key={pt.name}
                style={{
                  background: '#fff',
                  borderRadius: 16,
                  border: '1px solid #f0e6d8',
                  padding: 'clamp(24px, 2.5vw, 32px)',
                  boxShadow: '0 2px 12px rgba(26,14,6,0.04)',
                  transition: 'box-shadow 0.2s, transform 0.2s',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 32px rgba(26,14,6,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 12px rgba(26,14,6,0.04)'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: pt.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: pt.accent,
                }}>
                  <pt.Icon width={24} height={24} />
                </div>

                <div>
                  <h3 style={{
                    fontFamily: "'DM Serif Display', 'Playfair Display', serif",
                    fontSize: 20,
                    fontWeight: 400,
                    color: '#1c1917',
                    marginBottom: 8,
                  }}>
                    {pt.name}
                  </h3>
                  <p style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 12,
                    fontWeight: 400,
                    color: '#a8a29e',
                    lineHeight: 1.7,
                  }}>
                    {pt.examples}
                  </p>
                </div>

                <button
                  onClick={() => navigate('/contact')}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    padding: '10px 0',
                    borderRadius: 8,
                    background: 'transparent',
                    color: pt.accent,
                    border: `1.5px solid ${pt.accent}`,
                    cursor: 'pointer',
                    transition: 'background 0.2s, color 0.2s',
                    marginTop: 'auto',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = pt.accent; e.currentTarget.style.color = '#fff' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = pt.accent }}
                >
                  Request a Quote →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section style={{
        background: '#fff',
        padding: 'clamp(48px, 6vw, 72px) clamp(24px, 5vw, 80px)',
        borderTop: '1px solid #f0e6d8',
      }}>
        <div style={{
          maxWidth: 1080,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 24,
        }}>
          <div style={{ maxWidth: 520 }}>
            <h2 style={{
              fontFamily: "'DM Serif Display', 'Playfair Display', serif",
              fontSize: 'clamp(22px, 2.5vw, 32px)',
              fontWeight: 400,
              color: '#1c1917',
              marginBottom: 8,
            }}>
              Not sure what you need yet?
            </h2>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 15,
              fontWeight: 300,
              color: '#78716c',
              lineHeight: 1.75,
            }}>
              That is completely fine. Reach out and we will help you figure it out together — no pressure, no commitment.
            </p>
          </div>
          <button
            onClick={() => navigate('/contact')}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '0.05em',
              padding: '14px 32px',
              borderRadius: 10,
              background: '#1a0e06',
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
              transition: 'background 0.2s, transform 0.15s',
              flexShrink: 0,
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#292524'; e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#1a0e06'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            Get in Touch
          </button>
        </div>
      </section>

    </main>
  )
}
