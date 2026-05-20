import { motion } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'
import { ABOUT } from '../../lib/data'
import { fadeUp } from '../../lib/animations'


export default function About() {
  return (
    <section id="about" style={{ backgroundColor: 'var(--bg-alt)' }}>
      <div className="section-container">
        {/* Section header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ marginBottom: 64 }}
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
            About Me
          </motion.p>
          <motion.h2
            variants={fadeUp}
            custom={1}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
              maxWidth: 540,
            }}
          >
            Engineering depth over surface-level breadth.
          </motion.h2>
        </motion.div>

        {/* Content grid: Bio + Education | Focus cards */}
        <div
          style={{
            display: 'grid',
            gap: 40,
            gridTemplateColumns: '1fr',
          }}
          className="lg:grid-cols-[1fr_1fr]"
        >
          {/* Left: Bio + Education */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', gap: 28 }}
          >
            <motion.div variants={fadeUp} custom={0}>
              <p
                style={{
                  fontSize: '1.0625rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.8,
                  marginBottom: 16,
                }}
              >
                {ABOUT.bio}
              </p>
              <p
                style={{
                  fontSize: '1.0625rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.8,
                }}
              >
                {ABOUT.bio2}
              </p>
            </motion.div>

            {/* Education card */}
            <motion.div
              variants={fadeUp}
              custom={1}
              className="card"
              style={{ padding: 24 }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    backgroundColor: 'var(--accent-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    color: 'var(--accent)',
                  }}
                >
                  <GraduationCap size={20} />
                </div>
                <div>
                  <p
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: 'var(--text-muted)',
                      marginBottom: 4,
                    }}
                  >
                    Education
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.0625rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      marginBottom: 4,
                    }}
                  >
                    {ABOUT.education.degree}
                  </p>
                  <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', marginBottom: 8 }}>
                    {ABOUT.education.university}
                  </p>
                  <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <MapPin size={12} />
                      {ABOUT.education.location}
                    </span>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                      Graduating {ABOUT.education.graduation}
                    </span>
                    <span
                      style={{
                        fontSize: '0.8125rem',
                        fontWeight: 600,
                        color: 'var(--accent)',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      GPA {ABOUT.education.gpa}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Focus cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, alignContent: 'start' }}
          >
            {ABOUT.focus.map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                custom={i * 0.5}
                className="card"
                style={{ padding: 20 }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    backgroundColor: 'var(--accent-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 12,
                    fontSize: '1rem',
                    color: 'var(--accent)',
                    border: '1px solid color-mix(in srgb, var(--accent) 20%, transparent)',
                  }}
                >
                  {/* Geometric icon */}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <polygon points="8,1 15,5 15,11 8,15 1,11 1,5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                  </svg>
                </div>
                <h3
                  style={{
                    fontSize: '0.9375rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    marginBottom: 6,
                    fontFamily: 'var(--font-sans)',
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
