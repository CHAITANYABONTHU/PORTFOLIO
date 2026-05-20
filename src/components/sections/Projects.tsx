import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, X, ArrowUpRight, Wrench, ChevronRight, Hammer } from 'lucide-react'
import { GithubIcon as Github } from '../ui/Icons'
import { PROJECTS, type Project, type ProjectTag } from '../../lib/data'
import { fadeUp } from '../../lib/animations'

const FILTERS: { label: string; value: ProjectTag | 'All' }[] = [
  { label: 'All', value: 'All' },
  { label: 'Backend', value: 'Backend' },
  { label: 'Full-Stack', value: 'Full-Stack' },
  { label: 'AI / ML', value: 'AI/ML' },
]


function TagBadge({ tag }: { tag: ProjectTag }) {
  const colors: Record<ProjectTag, string> = {
    'Backend':    'color: #0d9488; background: #f0fdfa; border-color: rgba(13,148,136,0.25)',
    'Full-Stack': 'color: #6366f1; background: #eef2ff; border-color: rgba(99,102,241,0.25)',
    'AI/ML':      'color: #d97706; background: #fffbeb; border-color: rgba(217,119,6,0.25)',
  }
  return (
    <span
      style={{
        padding: '2px 10px',
        borderRadius: 999,
        fontSize: '0.75rem',
        fontWeight: 600,
        border: '1px solid',
        fontFamily: 'var(--font-mono)',
        ...(Object.fromEntries(colors[tag].split(';').map(s => {
          const [k, v] = s.split(':')
          return [k.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase()), v?.trim()]
        })) as React.CSSProperties),
      }}
    >
      {tag}
    </span>
  )
}

function ProjectDrawer({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        zIndex: 200,
        display: 'flex',
        justifyContent: 'flex-end',
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        style={{
          width: '100%',
          maxWidth: 560,
          height: '100%',
          backgroundColor: 'var(--surface)',
          borderLeft: '1px solid var(--border)',
          overflowY: 'auto',
          padding: 32,
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
              {project.tags.map(t => <TagBadge key={t} tag={t} />)}
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.5rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                lineHeight: 1.3,
              }}
            >
              {project.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              flexShrink: 0,
              width: 36,
              height: 36,
              borderRadius: 8,
              border: '1px solid var(--border)',
              background: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-secondary)',
              marginLeft: 12,
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Problem */}
        <div style={{ marginBottom: 24 }}>
          <h3 style={subHeadStyle}>Problem Statement</h3>
          <p style={bodyStyle}>{project.problem}</p>
        </div>

        {/* Description */}
        <div style={{ marginBottom: 24 }}>
          <h3 style={subHeadStyle}>Solution</h3>
          <p style={bodyStyle}>{project.description}</p>
        </div>

        {/* Architecture */}
        {project.architecture && (
          <div style={{ marginBottom: 24 }}>
            <h3 style={subHeadStyle}>Architecture</h3>
            <div
              style={{
                backgroundColor: 'var(--bg-alt)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: '16px 20px',
              }}
            >
              <p style={{ ...bodyStyle, fontFamily: 'var(--font-mono)', fontSize: '0.8125rem' }}>
                {project.architecture}
              </p>
            </div>
          </div>
        )}

        {/* Challenges */}
        {project.challenges && (
          <div style={{ marginBottom: 24 }}>
            <h3 style={subHeadStyle}>Key Challenges</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {project.challenges.map((c, i) => (
                <li
                  key={i}
                  style={{ display: 'flex', gap: 10, alignItems: 'flex-start', ...bodyStyle }}
                >
                  <ChevronRight size={14} style={{ color: 'var(--accent)', marginTop: 3, flexShrink: 0 }} />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Features */}
        <div style={{ marginBottom: 24 }}>
          <h3 style={subHeadStyle}>Key Features</h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {project.features.map((f, i) => (
              <li
                key={i}
                style={{ display: 'flex', gap: 10, alignItems: 'flex-start', ...bodyStyle }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    backgroundColor: 'var(--accent)',
                    flexShrink: 0,
                    marginTop: 7,
                  }}
                />
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Stack */}
        <div style={{ marginBottom: 28 }}>
          <h3 style={subHeadStyle}>Tech Stack</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {project.stack.map(s => (
              <span key={s} className="chip">{s}</span>
            ))}
          </div>
        </div>

        {/* Outcome */}
        <div
          style={{
            backgroundColor: 'var(--accent-light)',
            border: '1px solid color-mix(in srgb, var(--accent) 25%, transparent)',
            borderRadius: 10,
            padding: '16px 20px',
            marginBottom: 28,
          }}
        >
          <h3
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: 'var(--accent)',
              marginBottom: 6,
            }}
          >
            Outcome & Impact
          </h3>
          <p style={bodyStyle}>{project.outcome}</p>
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: 12 }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '10px 20px',
              borderRadius: 8,
              fontSize: '0.875rem',
              fontWeight: 500,
              textDecoration: 'none',
            }}
          >
            <Github size={15} />
            View Code
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '10px 20px',
                borderRadius: 8,
                fontSize: '0.875rem',
                fontWeight: 500,
                textDecoration: 'none',
              }}
            >
              <ExternalLink size={15} />
              Live Demo
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

const subHeadStyle: React.CSSProperties = {
  fontSize: '0.75rem',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: 'var(--text-muted)',
  marginBottom: 10,
}
const bodyStyle: React.CSSProperties = {
  fontSize: '0.9375rem',
  color: 'var(--text-secondary)',
  lineHeight: 1.75,
}

function ProjectCard({ project, index, onClick }: { project: Project; index: number; onClick: () => void }) {
  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      onClick={onClick}
      style={{ cursor: 'pointer', height: '100%' }}
    >
      <div
        className={`card${project.currentlyBuilding ? ' card-accent' : ''}`}
        style={{ padding: 24, height: '100%', display: 'flex', flexDirection: 'column' }}
      >
        {/* Header row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {project.tags.map(t => <TagBadge key={t} tag={t} />)}
          </div>
          {project.currentlyBuilding && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                fontSize: '0.7rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--accent)',
                backgroundColor: 'var(--accent-light)',
                border: '1px solid color-mix(in srgb, var(--accent) 30%, transparent)',
                padding: '3px 8px',
                borderRadius: 999,
              }}
            >
              <Hammer size={10} />
              Building
            </span>
          )}
        </div>

        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.125rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: 8,
            lineHeight: 1.3,
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            fontSize: '0.875rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            marginBottom: 16,
            flex: 1,
          }}
        >
          {project.problem}
        </p>

        {/* Stack chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
          {project.stack.slice(0, 4).map(s => (
            <span
              key={s}
              style={{
                padding: '2px 8px',
                borderRadius: 4,
                fontSize: '0.7rem',
                fontWeight: 500,
                fontFamily: 'var(--font-mono)',
                backgroundColor: 'var(--surface-2)',
                color: 'var(--text-muted)',
                border: '1px solid var(--border)',
              }}
            >
              {s}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span
              style={{
                padding: '2px 8px',
                borderRadius: 4,
                fontSize: '0.7rem',
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        {/* Footer row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 12,
            borderTop: '1px solid var(--border)',
          }}
        >
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View source on GitHub"
            onClick={e => e.stopPropagation()}
            style={{
              color: 'var(--text-muted)',
              transition: 'color 0.2s',
              display: 'flex',
              alignItems: 'center',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <Github size={16} />
          </a>
          <button
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              fontSize: '0.8125rem',
              color: 'var(--accent)',
              fontWeight: 500,
              fontFamily: 'var(--font-sans)',
              padding: 0,
            }}
          >
            Case Study
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<ProjectTag | 'All'>('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const featured = PROJECTS.find(p => p.featured)!
  const others = PROJECTS.filter(p => !p.featured)
  const filtered = filter === 'All' ? others : others.filter(p => p.tags.includes(filter))

  return (
    <>
      <section id="projects" style={{ backgroundColor: 'var(--bg-alt)' }}>
        <div className="section-container">
          {/* Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ marginBottom: 48 }}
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
              Projects
            </motion.p>
            <motion.div
              variants={fadeUp}
              custom={1}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20 }}
            >
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.02em',
                }}
              >
                What I've built.
              </h2>

              {/* Filter tabs */}
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {FILTERS.map(f => (
                  <button
                    key={f.value}
                    onClick={() => setFilter(f.value)}
                    style={{
                      padding: '6px 14px',
                      borderRadius: 8,
                      border: '1px solid',
                      fontSize: '0.8125rem',
                      fontWeight: 500,
                      cursor: 'pointer',
                      fontFamily: 'var(--font-sans)',
                      transition: 'all 0.2s ease',
                      backgroundColor: filter === f.value ? 'var(--accent)' : 'var(--surface)',
                      borderColor: filter === f.value ? 'var(--accent)' : 'var(--border)',
                      color: filter === f.value ? 'white' : 'var(--text-secondary)',
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Featured project */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ marginBottom: 32 }}
          >
            <motion.div variants={fadeUp} custom={0}>
              <div
                className="card lg:grid-cols-[1.4fr_1fr]"
                onClick={() => setSelectedProject(featured)}
                style={{
                  padding: 32,
                  cursor: 'pointer',
                  borderColor: 'var(--accent)',
                  boxShadow: '0 0 0 1px color-mix(in srgb, var(--accent) 15%, transparent)',
                  display: 'grid',
                  gap: 28,
                  gridTemplateColumns: '1fr',
                }}
              >
                {/* Left */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        color: 'var(--accent)',
                        border: '1px solid color-mix(in srgb, var(--accent) 30%, transparent)',
                        padding: '3px 10px',
                        borderRadius: 999,
                        backgroundColor: 'var(--accent-light)',
                      }}
                    >
                      ★ Featured Project
                    </span>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {featured.tags.map(t => <TagBadge key={t} tag={t} />)}
                    </div>
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'clamp(1.3rem, 3vw, 1.75rem)',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      marginBottom: 12,
                      lineHeight: 1.25,
                    }}
                  >
                    {featured.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.9375rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.75,
                      marginBottom: 20,
                    }}
                  >
                    {featured.description}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
                    {featured.stack.map(s => (
                      <span key={s} className="chip">{s}</span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <a
                      href={featured.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      className="btn-ghost"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '9px 18px',
                        borderRadius: 8,
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        textDecoration: 'none',
                      }}
                    >
                      <Github size={15} />
                      Source Code
                    </a>
                    <button
                      onClick={() => setSelectedProject(featured)}
                      className="btn-accent"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '9px 18px',
                        borderRadius: 8,
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        cursor: 'pointer',
                        fontFamily: 'var(--font-sans)',
                      }}
                    >
                      <Wrench size={15} />
                      Full Case Study
                    </button>
                  </div>
                </div>

                {/* Right: outcome + features */}
                <div
                  style={{
                    backgroundColor: 'var(--bg-alt)',
                    borderRadius: 12,
                    padding: 24,
                    border: '1px solid var(--border)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 16,
                  }}
                >
                  <div>
                    <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent)', marginBottom: 8 }}>
                      Outcome
                    </p>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                      {featured.outcome}
                    </p>
                  </div>
                  <div style={{ height: 1, backgroundColor: 'var(--border)' }} />
                  <div>
                    <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: 10 }}>
                      Highlights
                    </p>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 7 }}>
                      {featured.features.slice(0, 4).map((f, i) => (
                        <li key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                          <div
                            style={{
                              width: 5,
                              height: 5,
                              borderRadius: '50%',
                              backgroundColor: 'var(--accent)',
                              flexShrink: 0,
                              marginTop: 6,
                            }}
                          />
                          <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Project grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: 20,
            }}
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  onClick={() => setSelectedProject(project)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Case study drawer */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDrawer
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
