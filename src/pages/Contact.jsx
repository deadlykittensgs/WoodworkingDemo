import { useState } from 'react'
import usePageTitle from '../hooks/usePageTitle'

// TODO: Replace with your real Formspree form ID — sign up at formspree.io, create a form, and paste the endpoint here
const FORM_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID'

// TODO: Update to real shop address for the maps link
const MAPS_URL = 'https://maps.google.com/?q=1204+S+Peoria+Ave+Tulsa+OK+74120'

const inputStyle = {
  width: '100%',
  fontFamily: "'Inter', sans-serif",
  fontSize: 14,
  fontWeight: 400,
  color: '#1c1917',
  background: '#fff',
  border: '1px solid #e7d5c4',
  borderRadius: 10,
  padding: '13px 16px',
  outline: 'none',
  transition: 'border-color 0.2s',
  boxSizing: 'border-box',
}

const fieldLabel = {
  fontFamily: "'Inter', sans-serif",
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: '0.28em',
  textTransform: 'uppercase',
  color: '#a8a29e',
  display: 'block',
  marginBottom: 8,
}

// TODO: Replace all placeholder contact details below with real shop info before launch
const contactDetails = [
  {
    icon: (
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: 'Address',
    value: '1204 S Peoria Ave\nTulsa, OK 74120',
    href: MAPS_URL,
  },
  {
    icon: (
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 18.18v-.26z"/>
      </svg>
    ),
    label: 'Phone',
    value: '(918) 555-0147',
    href: 'tel:+19185550147',
  },
  {
    icon: (
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: 'Email',
    value: 'hello@ridgeandgrain.com',
    href: 'mailto:hello@ridgeandgrain.com',
  },
  {
    icon: (
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    label: 'Hours',
    value: 'Mon–Fri: 8am–5pm\nSat: By Appointment',
    href: null,
  },
]

export default function Contact() {
  usePageTitle('Contact Us')

  const [form, setForm] = useState({ email: '', phone: '', subject: '', message: '', _honeypot: '' })
  const [status, setStatus] = useState('idle')

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (form._honeypot) return
    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email: form.email,
          phone: form.phone || '(not provided)',
          subject: form.subject,
          message: form.message,
        }),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ email: '', phone: '', subject: '', message: '', _honeypot: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <main style={{ minHeight: '100vh', background: '#fff' }}>

      {/* ── Page header ── */}
      <div style={{ background: '#1a0e06', padding: 'clamp(56px, 8vw, 80px) clamp(24px, 5vw, 80px)' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: '#b45309',
            marginBottom: 14,
          }}>
            Get in Touch
          </p>
          <h1 style={{
            fontFamily: "'DM Serif Display', 'Playfair Display', serif",
            fontSize: 'clamp(36px, 5vw, 60px)',
            fontWeight: 400,
            color: '#fafaf9',
            lineHeight: 1.1,
          }}>
            Let's Talk About<br />Your Project.
          </h1>
        </div>
      </div>

      {/* ── Side-by-side layout ── */}
      <section style={{ background: '#fdf8f2', padding: 'clamp(56px, 7vw, 80px) clamp(24px, 5vw, 80px)' }}>
        <div style={{
          maxWidth: 1080,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: 'clamp(40px, 6vw, 72px)',
          alignItems: 'start',
        }}>

          {/* ── Left: info + photo ── */}
          <div>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 15,
              fontWeight: 300,
              color: '#78716c',
              lineHeight: 1.85,
              marginBottom: 36,
            }}>
              Questions about a project, timeline, or pricing? Send us a message and we will get back to you within one business day.
            </p>

            {/* Contact detail list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 36 }}>
              {contactDetails.map(({ icon, label, value, href }) => {
                const inner = (
                  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <div style={{
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      background: '#fef3c7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#b45309',
                      flexShrink: 0,
                    }}>
                      {icon}
                    </div>
                    <div>
                      <div style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 10,
                        fontWeight: 600,
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        color: '#a8a29e',
                        marginBottom: 2,
                      }}>
                        {label}
                      </div>
                      <div style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 14,
                        fontWeight: 400,
                        color: '#44403c',
                        lineHeight: 1.6,
                        whiteSpace: 'pre-line',
                      }}>
                        {value}
                      </div>
                    </div>
                  </div>
                )
                return href ? (
                  <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                    {inner}
                  </a>
                ) : (
                  <div key={label}>{inner}</div>
                )
              })}
            </div>

            {/* Shop photo */}
            <div style={{ borderRadius: 14, overflow: 'hidden', aspectRatio: '16/9', boxShadow: '0 8px 32px rgba(26,14,6,0.1)' }}>
              <img
                src="/images/workshop.jpg"
                alt="Inside the Ridge & Grain workshop"
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
          </div>

          {/* ── Right: form ── */}
          <div>
            {status === 'success' ? (
              <div style={{
                background: '#fff',
                border: '1px solid #f0e6d8',
                borderRadius: 20,
                padding: 'clamp(48px, 6vw, 64px) clamp(32px, 4vw, 48px)',
                textAlign: 'center',
                boxShadow: '0 2px 12px rgba(26,14,6,0.04)',
              }}>
                <div style={{ fontSize: 40, marginBottom: 20 }}>✉️</div>
                <h2 style={{
                  fontFamily: "'DM Serif Display', 'Playfair Display', serif",
                  fontSize: 'clamp(24px, 3vw, 30px)',
                  fontWeight: 400,
                  color: '#1c1917',
                  marginBottom: 12,
                }}>
                  Message Sent!
                </h2>
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 15,
                  fontWeight: 300,
                  color: '#78716c',
                  lineHeight: 1.8,
                  marginBottom: 28,
                }}>
                  We'll be in touch within one business day.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    padding: '12px 28px',
                    borderRadius: 10,
                    background: '#1a0e06',
                    color: '#fff',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#292524'}
                  onMouseLeave={e => e.currentTarget.style.background = '#1a0e06'}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{
                  background: '#fff',
                  border: '1px solid #f0e6d8',
                  borderRadius: 20,
                  padding: 'clamp(32px, 4vw, 48px)',
                  boxShadow: '0 2px 12px rgba(26,14,6,0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 20,
                }}
              >
                {/* Honeypot */}
                <input type="text" name="_honeypot" value={form._honeypot} onChange={handleChange}
                  tabIndex={-1} autoComplete="off" aria-hidden="true"
                  style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />

                <div>
                  <label htmlFor="contact-email" style={fieldLabel}>Email Address <span style={{ color: '#b45309' }}>*</span></label>
                  <input id="contact-email" type="email" name="email" required placeholder="your@email.com"
                    value={form.email} onChange={handleChange} style={inputStyle}
                    onFocus={e => e.currentTarget.style.borderColor = '#b45309'}
                    onBlur={e => e.currentTarget.style.borderColor = '#e7d5c4'} />
                </div>

                <div>
                  <label htmlFor="contact-phone" style={fieldLabel}>Phone <span style={{ color: '#d6d3d1', fontWeight: 400, letterSpacing: '0.02em', textTransform: 'none', fontSize: 12 }}>optional</span></label>
                  <input id="contact-phone" type="tel" name="phone" placeholder="(918) 555-0100"
                    value={form.phone} onChange={handleChange} style={inputStyle}
                    onFocus={e => e.currentTarget.style.borderColor = '#b45309'}
                    onBlur={e => e.currentTarget.style.borderColor = '#e7d5c4'} />
                </div>

                <div>
                  <label htmlFor="contact-subject" style={fieldLabel}>Subject <span style={{ color: '#b45309' }}>*</span></label>
                  <input id="contact-subject" type="text" name="subject" required placeholder="How can we help?"
                    value={form.subject} onChange={handleChange} style={inputStyle}
                    onFocus={e => e.currentTarget.style.borderColor = '#b45309'}
                    onBlur={e => e.currentTarget.style.borderColor = '#e7d5c4'} />
                </div>

                <div>
                  <label htmlFor="contact-message" style={fieldLabel}>Message <span style={{ color: '#b45309' }}>*</span></label>
                  <textarea id="contact-message" name="message" required rows={6} placeholder="Tell us about your project..."
                    value={form.message} onChange={handleChange}
                    style={{ ...inputStyle, resize: 'vertical', minHeight: 140 }}
                    onFocus={e => e.currentTarget.style.borderColor = '#b45309'}
                    onBlur={e => e.currentTarget.style.borderColor = '#e7d5c4'} />
                </div>

                {status === 'error' && (
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#ef4444', textAlign: 'center' }}>
                    Something went wrong. Please try again or email us directly.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: '0.05em',
                    padding: '14px 32px',
                    borderRadius: 10,
                    background: status === 'sending' ? '#a8a29e' : '#1a0e06',
                    color: '#fff',
                    border: 'none',
                    cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                    transition: 'background 0.2s',
                    alignSelf: 'flex-start',
                  }}
                  onMouseEnter={e => { if (status !== 'sending') e.currentTarget.style.background = '#292524' }}
                  onMouseLeave={e => { if (status !== 'sending') e.currentTarget.style.background = '#1a0e06' }}
                >
                  {status === 'sending' ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

    </main>
  )
}
