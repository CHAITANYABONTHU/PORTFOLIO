import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

/**
 * HeroPortrait — Premium portrait presentation component
 *
 * Design decisions:
 * - Layered card with subtle depth: soft outer shadow + inner border highlight
 * - Theme-aware accent ring that adapts from teal to brighter teal in dark mode
 * - Decorative background panel offset behind the image to create depth
 * - Floating "info badge" with role + location for visual interest
 * - Portrait cropped at chest/shoulders — professional composition
 * - Responsive: stacks on mobile, side-by-side on desktop
 */
export default function HeroPortrait() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
      style={{
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* ── Decorative offset panel behind the portrait ── */}
      <div
        className="portrait-bg-panel"
        aria-hidden="true"
      />

      {/* ── Main portrait container ── */}
      <div className="portrait-frame">
        {/* Accent ring border (inner glow effect) */}
        <div className="portrait-ring" aria-hidden="true" />

        {/* The actual image */}
        <img
          src="/portrait.jpg"
          alt="Chaitanya Bonthu — Software Engineer"
          className="portrait-img"
          loading="eager"
          decoding="async"
          draggable={false}
        />

        {/* Subtle bottom gradient for depth */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '35%',
            background: 'linear-gradient(to top, color-mix(in srgb, var(--bg) 40%, transparent), transparent)',
            borderRadius: '0 0 18px 18px',
            pointerEvents: 'none',
          }}
          aria-hidden="true"
        />
      </div>

      {/* ── Floating info badge — bottom right ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.5, ease: 'easeOut' }}
        className="portrait-badge"
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: '#22c55e',
            flexShrink: 0,
            boxShadow: '0 0 6px rgba(34, 197, 94, 0.5)',
          }}
        />
        <div>
          <p
            style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              lineHeight: 1.3,
            }}
          >
            Backend & Full-Stack
          </p>
          <p
            style={{
              fontSize: '0.6875rem',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: 3,
            }}
          >
            <MapPin size={10} />
            Hyderabad, India
          </p>
        </div>
      </motion.div>

      {/* ── Decorative dots — top left corner ── */}
      <div className="portrait-dots" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 4,
              height: 4,
              borderRadius: '50%',
              backgroundColor: 'var(--accent)',
              opacity: 0.35,
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}
