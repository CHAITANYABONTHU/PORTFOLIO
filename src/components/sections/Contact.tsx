import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ExternalLink, MapPin,
  Copy, Check, Send,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from '../ui/Icons'
import { PERSONAL } from '../../lib/data'
import { copyToClipboard } from '../../lib/utils'
import { fadeUp } from '../../lib/animations'


const CONNECT_LINKS = [
  { icon: GithubIcon, label: 'GitHub', sub: 'CHAITANYABONTHU', href: PERSONAL.github },
  { icon: LinkedinIcon, label: 'LinkedIn', sub: 'chaitanya-bonthu', href: PERSONAL.linkedin },
  { icon: LeetCodeIcon, label: 'LeetCode', sub: 'chaitanyabonthu_53', href: PERSONAL.leetcode },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleCopy = async () => {
    const ok = await copyToClipboard(PERSONAL.email)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Opens default mail client as a functional fallback
    const subject = encodeURIComponent(`Message from ${formData.name}`)
    const body = encodeURIComponent(formData.message)
    window.location.href = `mailto:${PERSONAL.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="contact">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ marginBottom: 64, textAlign: 'center' }}
        >
          <motion.p
            variants={fadeUp}
            custom={0}
            style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: 'var(--accent)',
              marginBottom: 8,
            }}
          >
            Contact
          </motion.p>
          <motion.h2
            variants={fadeUp}
            custom={1}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              marginBottom: 16,
            }}
          >
            Let's build something serious.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={2}
            style={{
              fontSize: '1.0625rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.7,
              maxWidth: 560,
              margin: '0 auto',
            }}
          >
            Open to internship opportunities, software engineering roles, research collaborations, and open-source projects. If you're building something interesting — reach out.
          </motion.p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gap: 40,
            gridTemplateColumns: '1fr',
            maxWidth: 960,
            margin: '0 auto',
          }}
          className="lg:grid-cols-[1fr_1.2fr]"
        >
          {/* Left: Contact info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', gap: 24 }}
          >
            {/* Email with copy */}
            <motion.div variants={fadeUp} custom={0} className="card" style={{ padding: 24 }}>
              <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: 10 }}>
                Email
              </p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <a
                  href={`mailto:${PERSONAL.email}`}
                  style={{
                    fontSize: '0.9375rem',
                    color: 'var(--accent)',
                    fontWeight: 500,
                    textDecoration: 'none',
                    fontFamily: 'var(--font-mono)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {PERSONAL.email}
                </a>
                <button
                  onClick={handleCopy}
                  aria-label="Copy email"
                  style={{
                    flexShrink: 0,
                    width: 32,
                    height: 32,
                    borderRadius: 7,
                    border: '1px solid var(--border)',
                    background: 'var(--surface-2)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: copied ? 'var(--accent)' : 'var(--text-muted)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
              {copied && (
                <p style={{ fontSize: '0.75rem', color: 'var(--accent)', marginTop: 6 }}>
                  Copied to clipboard!
                </p>
              )}
            </motion.div>

            {/* Location */}
            <motion.div variants={fadeUp} custom={1} style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <MapPin size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
              {PERSONAL.location}
            </motion.div>

            {/* Social links */}
            <motion.div variants={fadeUp} custom={2} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)' }}>
                Profiles
              </p>
              {CONNECT_LINKS.map(({ icon: Icon, label, sub, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '14px 18px',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 9,
                      backgroundColor: 'var(--accent-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent)',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={17} />
                  </div>
                  <div>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 1 }}>{label}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>@{sub}</p>
                  </div>
                  <ExternalLink size={14} style={{ marginLeft: 'auto', color: 'var(--text-muted)' }} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.form
              variants={fadeUp}
              custom={0}
              onSubmit={handleSubmit}
              className="card"
              style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}
            >
              <div style={{ display: 'grid', gap: 16, gridTemplateColumns: '1fr 1fr' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label htmlFor="contact-name" style={labelStyle}>Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Jane Smith"
                    value={formData.name}
                    onChange={e => setFormData(d => ({ ...d, name: e.target.value }))}
                    style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--accent) 15%, transparent)' }}
                    onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label htmlFor="contact-email" style={labelStyle}>Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    value={formData.email}
                    onChange={e => setFormData(d => ({ ...d, email: e.target.value }))}
                    style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--accent) 15%, transparent)' }}
                    onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label htmlFor="contact-msg" style={labelStyle}>Message</label>
                <textarea
                  id="contact-msg"
                  required
                  rows={5}
                  placeholder="Tell me about the opportunity, project, or collaboration..."
                  value={formData.message}
                  onChange={e => setFormData(d => ({ ...d, message: e.target.value }))}
                  style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
                  onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--accent) 15%, transparent)' }}
                  onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' }}
                />
              </div>

              <button
                type="submit"
                className="btn-accent"
                style={{
                  padding: '12px 24px',
                  borderRadius: 10,
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'var(--font-sans)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                }}
              >
                {sent ? (
                  <>
                    <Check size={16} />
                    Opening Email Client…
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>

              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                This will open your email client with the message pre-filled.
              </p>
            </motion.form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

const labelStyle: React.CSSProperties = {
  fontSize: '0.8125rem',
  fontWeight: 500,
  color: 'var(--text-secondary)',
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: 8,
  border: '1px solid var(--border)',
  backgroundColor: 'var(--bg-alt)',
  color: 'var(--text-primary)',
  fontSize: '0.9375rem',
  fontFamily: 'var(--font-sans)',
  outline: 'none',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
}
