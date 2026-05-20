import { motion } from 'framer-motion'
import { SKILLS } from '../../lib/data'
import { fadeUp } from '../../lib/animations'


export default function Skills() {
  return (
    <section id="skills">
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
            Technical Skills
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
              maxWidth: 540,
            }}
          >
            Tools I work with, technologies I trust.
          </motion.h2>
        </motion.div>

        {/* Skill categories */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          {SKILLS.map((cat, catIdx) => (
            <motion.div
              key={cat.category}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div
                variants={fadeUp}
                custom={0}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 20,
                }}
              >
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--text-muted)',
                    minWidth: 100,
                  }}
                >
                  {cat.category}
                </span>
                <div style={{ flex: 1, height: 1, backgroundColor: 'var(--border)' }} />
              </motion.div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {cat.items.map((item, itemIdx) => (
                  <motion.div
                    key={item.name}
                    variants={fadeUp}
                    custom={(catIdx + itemIdx) * 0.3}
                  >
                    <div
                      className="chip"
                      style={{ cursor: 'default' }}
                    >
                      <img
                        src={item.icon}
                        alt={`${item.name} logo`}
                        className="tech-logo"
                        loading="lazy"
                        onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                      />
                      {item.name}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
