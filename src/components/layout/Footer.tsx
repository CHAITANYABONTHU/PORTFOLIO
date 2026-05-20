import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from '../ui/Icons'
import { PERSONAL } from '../../lib/data'
import { scrollTo } from '../../lib/utils'

const NAV_LINKS = ['about', 'skills', 'projects', 'experience', 'achievements', 'contact']
const SOCIALS = [
  { icon: GithubIcon,   href: PERSONAL.github,   label: 'GitHub' },
  { icon: LinkedinIcon,  href: PERSONAL.linkedin,  label: 'LinkedIn' },
  { icon: Mail,     href: `mailto:${PERSONAL.email}`, label: 'Email' },
  { icon: LeetCodeIcon, href: PERSONAL.leetcode, label: 'LeetCode' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border)',
        backgroundColor: 'var(--bg-alt)',
        padding: '48px 24px 32px',
      }}
    >
      <div style={{ maxWidth: 1120, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 40,
            marginBottom: 40,
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="36" height="36" rx="8" fill="var(--accent)" />
                <text
                  x="50%"
                  y="50%"
                  dominantBaseline="central"
                  textAnchor="middle"
                  fontFamily="'Playfair Display', Georgia, serif"
                  fontSize="15"
                  fontWeight="700"
                  fill="white"
                >
                  CB
                </text>
              </svg>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 600,
                  fontSize: '1rem',
                  color: 'var(--text-primary)',
                }}
              >
                Chaitanya Bonthu
              </span>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: 260 }}>
              Full-Stack Developer & Backend Engineer. Building systems with intention.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: 16 }}>
              Navigation
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {NAV_LINKS.map(id => (
                <li key={id}>
                  <button
                    onClick={() => scrollTo(id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                      color: 'var(--text-secondary)',
                      padding: 0,
                      fontFamily: 'var(--font-sans)',
                      textTransform: 'capitalize',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={e => (e.target as HTMLElement).style.color = 'var(--accent)'}
                    onMouseLeave={e => (e.target as HTMLElement).style.color = 'var(--text-secondary)'}
                  >
                    {id}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: 16 }}>
              Connect
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: '0.875rem',
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
                >
                  <Icon size={15} />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            paddingTop: 24,
            borderTop: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
            © {year} Chaitanya Bonthu. Built with React & Tailwind CSS.
          </p>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
            {PERSONAL.location}
          </p>
        </div>
      </div>
    </footer>
  )
}
