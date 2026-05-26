import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiPhone } from 'react-icons/fi'
import { personal } from '../data/portfolioData'

const SOCIAL = [
  { icon: FiGithub,   href: personal.social.github,              label: 'GitHub' },
  { icon: FiLinkedin, href: personal.social.linkedin,            label: 'LinkedIn' },
  { icon: FiTwitter,  href: personal.social.twitter,             label: 'X / Twitter' },
  { icon: FiMail,     href: `mailto:${personal.contact.email}`,  label: 'Email' },
  { icon: FiPhone,    href: `https://wa.me/${personal.contact.whatsapp}`, label: 'WhatsApp' },
]

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(0,212,255,0.1)',
      background: 'rgba(6,15,30,0.6)',
      padding:    '2.5rem 0',
      position:   'relative',
      zIndex:     1,
    }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem' }}>

        {/* Social icons */}
        <div style={{ display: 'flex', gap: '1.75rem' }}>
          {SOCIAL.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              title={label}
              style={{ color: 'var(--gray-mid)', fontSize: '1.15rem', display: 'flex', alignItems: 'center', transition: 'var(--tr)' }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--cyan)'; e.currentTarget.style.textShadow = 'var(--glow-sm)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--gray-mid)'; e.currentTarget.style.textShadow = 'none' }}
            >
              <Icon />
            </a>
          ))}
        </div>

        {/* Wordmark */}
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--gray)', letterSpacing: '0.12em', textAlign: 'center' }}>
          <span style={{ color: 'var(--cyan)' }}>{'<'}</span>
          {' '}KANANELO CHABELI{' '}
          <span style={{ color: 'var(--cyan)' }}>{'/>'}</span>
          {'  '}© {new Date().getFullYear()}
        </p>

        {/* Tagline */}
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--gray)', letterSpacing: '0.08em' }}>
          Engineered with precision. Built for impact.
        </p>
      </div>
    </footer>
  )
}
