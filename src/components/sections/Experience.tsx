import { motion } from 'framer-motion'
import { BookOpen, Code2, Trophy, GraduationCap } from 'lucide-react'
import { EXPERIENCE } from '../../lib/data'
import { fadeUp } from '../../lib/animations'

const TYPE_CONFIG = {
  education:  { icon: GraduationCap, color: '#6366f1' },
  project:    { icon: Code2,         color: '#0d9488' },
  hackathon:  { icon: Trophy,        color: '#d97706' },
  work:       { icon: BookOpen,      color: '#06b6d4' },
} as const

export default function Experience() {
  return (
    <section id="experience">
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
            Journey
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
            Education & Milestones
          </motion.h2>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ position: 'relative', paddingLeft: 48 }}
        >
          {/* Vertical line */}
          <div
            style={{
              position: 'absolute',
              left: 19,
              top: 8,
              bottom: 8,
              width: 1,
              background: 'linear-gradient(to bottom, var(--accent), transparent)',
            }}
            aria-hidden="true"
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {EXPERIENCE.map((item, i) => {
              const config = TYPE_CONFIG[item.type as keyof typeof TYPE_CONFIG] ?? TYPE_CONFIG.project
              const Icon = config.icon

              return (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  custom={i}
                  style={{ position: 'relative' }}
                >
                  {/* Dot */}
                  <div
                    style={{
                      position: 'absolute',
                      left: -38,
                      top: 20,
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: 'var(--surface)',
                      border: '1px solid var(--border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: config.color,
                    }}
                    aria-hidden="true"
                  >
                    <Icon size={16} />
                  </div>

                  <div
                    className="card"
                    style={{ padding: 24 }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                        gap: 8,
                        marginBottom: 6,
                      }}
                    >
                      <h3
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.0625rem',
                          fontWeight: 700,
                          color: 'var(--text-primary)',
                        }}
                      >
                        {item.title}
                      </h3>
                      <span
                        style={{
                          fontSize: '0.8125rem',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--text-muted)',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.period}
                      </span>
                    </div>

                    <p
                      style={{
                        fontSize: '0.875rem',
                        color: 'var(--accent)',
                        fontWeight: 500,
                        marginBottom: 10,
                      }}
                    >
                      {item.org}
                    </p>

                    <p
                      style={{
                        fontSize: '0.9rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.7,
                        marginBottom: item.tags.length > 0 ? 14 : 0,
                      }}
                    >
                      {item.description}
                    </p>

                    {item.tags.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {item.tags.map(tag => (
                          <span key={tag} className="chip">{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
