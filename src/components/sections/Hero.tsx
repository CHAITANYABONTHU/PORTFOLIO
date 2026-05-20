import { motion } from 'framer-motion'
import { MapPin, ArrowDown } from 'lucide-react'
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from '../ui/Icons'
import HeroPortrait from '../ui/HeroPortrait'
import { PERSONAL, MARQUEE_ITEMS } from '../../lib/data'
import { scrollTo } from '../../lib/utils'
import { fadeUp } from '../../lib/animations'


const SOCIALS = [
  { icon: GithubIcon,   href: PERSONAL.github,   label: 'GitHub' },
  { icon: LinkedinIcon,  href: PERSONAL.linkedin,  label: 'LinkedIn' },
  { icon: LeetCodeIcon, href: PERSONAL.leetcode, label: 'LeetCode' },
]


export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 80,
      }}
    >
      {/* Subtle dot-grid background */}
      <div
        className="dot-grid"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.5,
          zIndex: 0,
        }}
        aria-hidden="true"
      />

      {/* Soft accent gradient — top right */}
      <div
        style={{
          position: 'absolute',
          top: '5%',
          right: '5%',
          width: 480,
          height: 480,
          borderRadius: '50%',
          background: 'radial-gradient(circle, color-mix(in srgb, var(--accent) 8%, transparent) 0%, transparent 70%)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      />

      <div
        style={{
          maxWidth: 1120,
          margin: '0 auto',
          padding: '0 24px',
          width: '100%',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 48,
            alignItems: 'center',
          }}
          className="lg:grid-cols-[1.1fr_0.9fr]"
        >
          {/* Left: Text content */}
          <motion.div
            initial="hidden"
            animate="visible"
            style={{ maxWidth: 620 }}
          >
            {/* Status badge */}
            <motion.div
              variants={fadeUp}
              custom={0}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '5px 14px',
                borderRadius: 999,
                backgroundColor: 'var(--accent-light)',
                border: '1px solid color-mix(in srgb, var(--accent) 30%, transparent)',
                marginBottom: 24,
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent)',
                  animation: 'pulse 2s ease-in-out infinite',
                }}
              />
              <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
              <span style={{ fontSize: '0.8125rem', color: 'var(--accent)', fontWeight: 500 }}>
                {PERSONAL.availability}
              </span>
            </motion.div>

            {/* Name heading */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.6rem, 6vw, 4.5rem)',
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
                marginBottom: 16,
              }}
            >
              Chaitanya{' '}
              <span style={{ color: 'var(--accent)' }}>Bonthu</span>
            </motion.h1>

            {/* Title */}
            <motion.p
              variants={fadeUp}
              custom={2}
              style={{
                fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                fontWeight: 500,
                color: 'var(--text-secondary)',
                marginBottom: 20,
                letterSpacing: '-0.01em',
              }}
            >
              Full-Stack Developer · Backend Engineer · CSE Undergraduate
            </motion.p>

            {/* Tagline */}
            <motion.p
              variants={fadeUp}
              custom={3}
              style={{
                fontSize: '1rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.75,
                marginBottom: 32,
                maxWidth: 520,
              }}
            >
              {PERSONAL.tagline} I care about clean APIs, efficient data pipelines, and software that scales reliably.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              custom={4}
              style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 36 }}
            >
              <button
                onClick={() => scrollTo('projects')}
                className="btn-accent"
                style={{
                  padding: '12px 28px',
                  borderRadius: 10,
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                View Projects
              </button>
              <button
                onClick={() => scrollTo('contact')}
                className="btn-ghost"
                style={{
                  padding: '12px 28px',
                  borderRadius: 10,
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                Get in Touch
              </button>
            </motion.div>

            {/* Social + Location row */}
            <motion.div
              variants={fadeUp}
              custom={5}
              style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}
            >
              <div style={{ display: 'flex', gap: 8 }}>
                {SOCIALS.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      border: '1px solid var(--border)',
                      backgroundColor: 'var(--surface)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = 'var(--accent)'
                      e.currentTarget.style.color = 'var(--accent)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'var(--border)'
                      e.currentTarget.style.color = 'var(--text-secondary)'
                    }}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-muted)', fontSize: '0.8125rem' }}>
                <MapPin size={13} />
                {PERSONAL.location}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Portrait visual */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
            className="hidden lg:block"
            style={{ position: 'relative' }}
          >
            <HeroPortrait />
          </motion.div>
        </div>

        {/* Tech marquee strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          style={{ marginTop: 64, overflow: 'hidden', position: 'relative' }}
        >
          <div
            style={{
              borderTop: '1px solid var(--border)',
              borderBottom: '1px solid var(--border)',
              padding: '12px 0',
              display: 'flex',
              alignItems: 'center',
              gap: 0,
            }}
          >
            <div
              className="marquee-track"
              style={{ display: 'flex', gap: 40, whiteSpace: 'nowrap', minWidth: 'max-content' }}
            >
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
                <span
                  key={i}
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 500,
                  }}
                >
                  {item}
                  <span style={{ marginLeft: 40, color: 'var(--border-strong)' }}>·</span>
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          position: 'absolute',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          color: 'var(--text-muted)',
          cursor: 'pointer',
          zIndex: 1,
        }}
        onClick={() => scrollTo('about')}
      >
        <span style={{ fontSize: '0.6875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  )
}
