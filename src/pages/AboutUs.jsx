import usePageTitle from '../hooks/usePageTitle'
import { IconHammer, IconTree, IconHeart } from '../components/Icons'

// TODO: Replace placeholder names, roles, and photo filenames with real team members before launch
const team = [
  { name: 'Owen Ridge', role: 'Master Craftsman & Founder', img: '/images/team-owen.jpg' },
  { name: 'Clara Sutton', role: 'Design Consultant', img: '/images/team-clara.jpg' },
  { name: 'Marcus Webb', role: 'Finish Carpenter', img: '/images/team-marcus.jpg' },
]

const values = [
  { Icon: IconHammer, title: 'Craftsmanship', desc: 'Hand-cut joinery, proper surface prep, and finishes that enhance the wood — never hide it.' },
  { Icon: IconTree,   title: 'Solid Materials', desc: 'We only use solid hardwoods and quality sheet goods. No veneers over MDF unless the client specifically requests it.' },
  { Icon: IconHeart,  title: 'Client First', desc: 'Your vision drives every project. We listen before we draw, and we keep you updated every step of the build.' },
]

const label = {
  fontFamily: "'Inter', sans-serif",
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: '0.32em',
  textTransform: 'uppercase',
  color: '#a8a29e',
}

export default function AboutUs() {
  usePageTitle('About Us')
  return (
    <main style={{ minHeight: '100vh', background: '#fff' }}>

      {/* ── Light top banner ── */}
      <div style={{
        background: '#fdf8f2',
        padding: 'clamp(56px, 8vw, 88px) clamp(24px, 5vw, 80px)',
        borderBottom: '1px solid #f0e6d8',
        overflow: 'hidden',
      }}>
        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
            gap: 'clamp(40px, 6vw, 80px)',
            alignItems: 'flex-end',
          }}>

            {/* Text */}
            <div style={{ paddingBottom: 'clamp(40px, 6vw, 72px)' }}>
              <p style={{ ...label, color: '#b45309', marginBottom: 16 }}>Our Story</p>
              <h1 style={{
                fontFamily: "'DM Serif Display', 'Playfair Display', serif",
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 400,
                color: '#1c1917',
                lineHeight: 1.08,
                marginBottom: 20,
              }}>
                A Small Shop with<br />High Standards.
              </h1>
              <div style={{ width: 80, height: 2, background: '#b45309', borderRadius: 2, marginBottom: 24 }} />
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(14px, 1.6vw, 16px)',
                fontWeight: 300,
                color: '#78716c',
                lineHeight: 1.85,
                maxWidth: 400,
              }}>
                {/* TODO: Update city, founding year, and backstory with real shop history */}
                Founded in Tulsa in 2011, Ridge &amp; Grain has spent over a decade building furniture and cabinetry that people pass down to their kids.
              </p>
            </div>

            {/* Hero image */}
            <div style={{
              borderRadius: 16,
              overflow: 'hidden',
              aspectRatio: '4/3',
              alignSelf: 'center',
              boxShadow: '0 16px 48px rgba(26,14,6,0.1)',
              marginBottom: 'clamp(40px, 6vw, 72px)',
            }}>
              <img
                src="/images/furniture-sofa.jpg"
                alt="Custom crafted furniture in a warm home setting"
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Two-col story ── */}
      <section style={{ background: '#fff', padding: 'clamp(64px, 8vw, 96px) clamp(24px, 5vw, 80px)' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(40px, 6vw, 80px)',
            alignItems: 'center',
          }}>

            {/* Photo — comes second on mobile via order */}
            <div className="story-photo" style={{ borderRadius: 16, overflow: 'hidden', aspectRatio: '3/4', boxShadow: '0 16px 48px rgba(26,14,6,0.1)' }}>
              <img
                src="/images/workshop-craft.jpg"
                alt="Owen Ridge working at the bench"
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>

            {/* Text — comes first on mobile via order */}
            <div className="story-text">
              <p style={{ ...label, marginBottom: 16 }}>Our Mission</p>
              <h2 style={{
                fontFamily: "'DM Serif Display', 'Playfair Display', serif",
                fontSize: 'clamp(26px, 3vw, 38px)',
                fontWeight: 400,
                color: '#1c1917',
                lineHeight: 1.15,
                marginBottom: 20,
              }}>
                Honest Work.<br />Real Wood.<br />Furniture That Lasts.
              </h2>
              <div style={{ width: 80, height: 2, background: '#fcd34d', borderRadius: 2, marginBottom: 24 }} />
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                fontWeight: 300,
                color: '#78716c',
                lineHeight: 1.85,
                marginBottom: 20,
              }}>
                We started with a simple belief: your home deserves better than flat-pack furniture. We use solid hardwoods, proper joinery, and finishes that get more beautiful with age — not less.
              </p>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                fontWeight: 300,
                color: '#78716c',
                lineHeight: 1.85,
              }}>
                {/* TODO: Update piece count and region with real stats */}
                Over 400 pieces later, our work is in homes all across Oklahoma. We are still a small team, and that is intentional — every project gets our full attention from first sketch to final delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values — horizontal list ── */}
      <section style={{ background: '#1a0e06', padding: 'clamp(56px, 7vw, 80px) clamp(24px, 5vw, 80px)' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={{ ...label, color: '#b45309', marginBottom: 14 }}>What We Stand For</p>
            <h2 style={{
              fontFamily: "'DM Serif Display', 'Playfair Display', serif",
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              fontWeight: 400,
              color: '#fafaf9',
            }}>
              Our Core Values
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 0, overflow: 'hidden' }}>
            {values.map((value) => (
              <div key={value.title} style={{
                padding: 'clamp(28px, 3vw, 40px)',
                borderTop: '1px solid #292524',
                borderRight: '1px solid #292524',
              }}>
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  background: 'rgba(180,83,9,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                  color: '#b45309',
                }}>
                  <value.Icon width={22} height={22} />
                </div>
                <h3 style={{
                  fontFamily: "'DM Serif Display', 'Playfair Display', serif",
                  fontSize: 22,
                  fontWeight: 400,
                  color: '#fafaf9',
                  marginBottom: 12,
                }}>
                  {value.title}
                </h3>
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14,
                  fontWeight: 500,
                  color: '#e7e5e4',
                  lineHeight: 1.8,
                }}>
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section style={{ background: '#fff', padding: 'clamp(64px, 8vw, 96px) clamp(24px, 5vw, 80px)' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div style={{ marginBottom: 48 }}>
            <p style={{ ...label, marginBottom: 14 }}>The People</p>
            <h2 style={{
              fontFamily: "'DM Serif Display', 'Playfair Display', serif",
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              fontWeight: 400,
              color: '#1c1917',
            }}>
              Meet the Team
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 20,
          }}>
            {team.map(({ name, role, img }) => (
              <div key={name} style={{
                borderRadius: 16,
                overflow: 'hidden',
                border: '1px solid #f0e6d8',
                boxShadow: '0 2px 12px rgba(26,14,6,0.04)',
              }}>
                <div style={{ aspectRatio: '3/2', overflow: 'hidden' }}>
                  <img
                    src={img}
                    alt={name}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={{ padding: '20px 24px' }}>
                  <p style={{
                    fontFamily: "'DM Serif Display', 'Playfair Display', serif",
                    fontSize: 18,
                    fontWeight: 400,
                    color: '#1c1917',
                    marginBottom: 4,
                  }}>
                    {name}
                  </p>
                  <p style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 12,
                    fontWeight: 500,
                    color: '#b45309',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}>
                    {role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  )
}
