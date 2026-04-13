import { IconHammer, IconBox, IconRuler, IconTree } from './Icons'

const services = [
  {
    Icon: IconHammer,
    title: 'Custom Furniture',
    desc: 'Dining tables, beds, benches, and chairs built to your dimensions from white oak, walnut, maple, and more.',
  },
  {
    Icon: IconBox,
    title: 'Cabinetry & Built-ins',
    desc: 'Kitchen cabinets, bathroom vanities, bookcases, and entertainment centers fit precisely to your space.',
  },
  {
    Icon: IconRuler,
    title: 'Design Consultation',
    desc: 'Not sure where to start? We offer free in-home consultations to help you plan dimensions, wood species, and finish.',
  },
  {
    Icon: IconTree,
    title: 'Outdoor Projects',
    desc: 'Pergolas, decks, outdoor dining sets, and benches in weather-resistant hardwoods like teak and ipe.',
  },
]

export default function HeadshotSection() {
  return (
    <section style={{ background: '#fdf8f2', padding: 'clamp(64px, 8vw, 96px) clamp(24px, 5vw, 64px)' }}>
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: '#a8a29e',
            marginBottom: 12,
          }}>
            What We Build
          </p>
          <div>
            <h2 style={{
              fontFamily: "'DM Serif Display', 'Playfair Display', serif",
              fontSize: 'clamp(28px, 3.5vw, 44px)',
              fontWeight: 400,
              color: '#1c1917',
              lineHeight: 1.1,
            }}>
              Crafted for Every<br />Room in Your Home
            </h2>
            <div style={{ width: 80, height: 2, background: '#b45309', borderRadius: 2, marginTop: 16 }} />
          </div>
        </div>

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 0,
          borderRadius: 16,
          overflow: 'hidden',
          border: '1px solid #f0e6d8',
          boxShadow: '0 4px 24px rgba(26,14,6,0.06)',
        }}>
          {services.map((service) => (
            <div
              key={service.title}
              style={{
                background: '#fff',
                padding: 'clamp(28px, 3vw, 40px) clamp(22px, 2.5vw, 32px)',
                borderRight: '1px solid #f0e6d8',
                borderBottom: '1px solid #f0e6d8',
                transition: 'background 0.2s',
                cursor: 'default',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#fffbf5'}
              onMouseLeave={e => e.currentTarget.style.background = '#fff'}
            >
              <div style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                background: '#fef3c7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 20,
                color: '#b45309',
              }}>
                <service.Icon width={22} height={22} />
              </div>
              <h3 style={{
                fontFamily: "'DM Serif Display', 'Playfair Display', serif",
                fontSize: 20,
                fontWeight: 400,
                color: '#1c1917',
                marginBottom: 10,
                lineHeight: 1.2,
              }}>
                {service.title}
              </h3>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 300,
                color: '#78716c',
                lineHeight: 1.8,
              }}>
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
