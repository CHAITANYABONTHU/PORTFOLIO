import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { ACHIEVEMENTS } from '../../lib/data'
import { fadeUp } from '../../lib/animations'


// GitHub-heatmap-inspired contribution grid (visual only, placeholder data)
function ContributionGrid() {
  const WEEKS = 26
  const DAYS = 7
  const levels = [0, 0, 1, 1, 2, 2, 3, 3, 4, 1, 0, 2, 3, 4, 2, 1, 0, 3, 4, 4, 2, 0, 1, 3, 2, 1, 0, 2, 4, 3, 1, 2, 0, 4, 3, 1, 2, 0, 2, 1, 3, 4, 2, 1, 0, 1, 4, 2, 3, 1, 2, 0, 1, 3, 4, 2, 1, 3, 4, 0, 1, 2, 3, 4, 2, 1, 0, 2, 4, 3, 1, 2, 4, 3, 1, 0, 2, 1, 3, 4, 2, 1, 0, 1, 4, 2, 3, 1, 2, 0, 1, 3, 4, 2, 1, 3, 4, 0, 1, 2, 3, 4, 2, 1, 0, 2, 4, 3, 1, 2, 4, 3, 1, 0, 2, 1, 3, 4, 2, 1, 0, 1, 4, 2, 3, 1, 2, 0, 1, 3, 4, 2, 1, 3, 4, 0, 1, 2, 3, 4, 2, 1, 0, 2, 4, 3, 1, 2, 4, 3, 1, 0, 2, 1, 3, 4, 2, 1, 0, 1, 4, 2, 3, 1, 2, 0, 1, 3, 4, 2, 1, 3, 4, 0, 1, 2, 3, 4, 2, 1, 0, 2]

  const cellColor = (level: number) => {
    const palette = ['var(--surface-2)', 'var(--accent-muted)', 'color-mix(in srgb, var(--accent) 40%, transparent)', 'color-mix(in srgb, var(--accent) 65%, transparent)', 'var(--accent)']
    return palette[Math.min(level, 4)]
  }

  return (
    <div style={{ overflowX: 'auto', paddingBottom: 4 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${WEEKS}, 1fr)`,
          gap: 3,
          minWidth: 400,
        }}
        role="img"
        aria-label="GitHub contribution heatmap (illustrative)"
      >
        {Array.from({ length: WEEKS }).map((_, week) =>
          Array.from({ length: DAYS }).map((_, day) => {
            const idx = week * DAYS + day
            const level = levels[idx % levels.length]
            return (
              <div
                key={`${week}-${day}`}
                className="heatmap-cell"
                style={{
                  width: '100%',
                  aspectRatio: '1',
                  backgroundColor: cellColor(level),
                  borderRadius: 2,
                }}
                title={`Level ${level}`}
              />
            )
          })
        )}
      </div>
    </div>
  )
}

export default function Achievements() {
  return (
    <section id="achievements" style={{ backgroundColor: 'var(--bg-alt)' }}>
      <div className="section-container">
        {/* Header */}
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
            Achievements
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
            }}
          >
            Credentials & Coding Activity
          </motion.h2>
        </motion.div>

        <div style={{ display: 'grid', gap: 40 }}>
          {/* Achievement cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: 16,
            }}
          >
            {ACHIEVEMENTS.map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                custom={i}
                className="card"
                style={{ padding: 20 }}
              >
                <div style={{ fontSize: '1.5rem', marginBottom: 10 }}>{item.icon}</div>
                <h3
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.9375rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    marginBottom: 6,
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                    marginBottom: item.link ? 12 : 0,
                  }}
                >
                  {item.description}
                </p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: '0.8rem',
                      color: 'var(--accent)',
                      fontWeight: 500,
                      textDecoration: 'none',
                      transition: 'opacity 0.2s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.opacity = '0.75')}
                    onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                  >
                    {item.linkLabel}
                    <ExternalLink size={11} />
                  </a>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* GitHub Heatmap */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="card"
            style={{ padding: 28 }}
          >
            <motion.div variants={fadeUp} custom={0}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 20,
                  flexWrap: 'wrap',
                  gap: 10,
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: '0.9375rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      marginBottom: 2,
                    }}
                  >
                    GitHub Contribution Activity
                  </h3>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                    Last 6 months — illustrative snapshot
                  </p>
                </div>
                <a
                  href="https://github.com/CHAITANYABONTHU"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: '0.8125rem',
                    color: 'var(--accent)',
                    fontWeight: 500,
                    textDecoration: 'none',
                  }}
                >
                  View GitHub
                  <ExternalLink size={13} />
                </a>
              </div>
              <ContributionGrid />

              {/* Legend */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 12, justifyContent: 'flex-end' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Less</span>
                {[0, 1, 2, 3, 4].map(l => (
                  <div
                    key={l}
                    style={{
                      width: 11,
                      height: 11,
                      borderRadius: 2,
                      backgroundColor: ['var(--surface-2)', 'var(--accent-muted)', 'color-mix(in srgb, var(--accent) 40%, transparent)', 'color-mix(in srgb, var(--accent) 65%, transparent)', 'var(--accent)'][l],
                    }}
                  />
                ))}
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>More</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
