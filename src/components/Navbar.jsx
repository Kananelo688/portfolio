import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

const NAV = [
  { path: '/',           label: 'Home',       code: '00' },
  { path: '/experience', label: 'Experience', code: '01' },
  { path: '/education',  label: 'Education',  code: '02' },
  { path: '/skills',     label: 'Skills',     code: '03' },
  { path: '/projects',   label: 'Projects',   code: '04' },
  { path: '/blog',       label: 'Blog',       code: '05' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open,     setOpen]     = useState(false)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setOpen(false) }, [location])

  const navStyle = {
    position:     'fixed',
    top: 0, left: 0, right: 0,
    zIndex:       1000,
    height:       '70px',
    background:   scrolled ? 'rgba(2,8,16,0.96)' : 'rgba(2,8,16,0.65)',
    backdropFilter: 'blur(24px)',
    borderBottom: scrolled ? '1px solid rgba(0,212,255,0.18)' : '1px solid transparent',
    boxShadow:    scrolled ? '0 4px 40px rgba(0,212,255,0.04)' : 'none',
    transition:   'all 0.4s ease',
  }

  return (
    <>
      <nav style={navStyle}>
        <div className="container" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Logo */}
          <NavLink to="/" style={{ textDecoration: 'none' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', letterSpacing: '0.18em' }}>
              <span style={{ color: 'var(--cyan)', textShadow: 'var(--glow-sm)' }}>KC</span>
              <span style={{ color: 'var(--gray-mid)' }}>.</span>
              <span style={{ color: 'var(--white)', opacity: 0.45, fontSize: '0.85rem' }}>DEV</span>
            </div>
          </NavLink>

          {/* Desktop links */}
          <div className="desktop-nav" style={{ display: 'flex', gap: '0.1rem', alignItems: 'center' }}>
            {NAV.map(link => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                style={({ isActive }) => ({
                  textDecoration: 'none',
                  padding: '6px 13px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color:        isActive ? 'var(--cyan)' : 'var(--gray-mid)',
                  borderBottom: isActive ? '1px solid var(--cyan)' : '1px solid transparent',
                  textShadow:   isActive ? 'var(--glow-sm)' : 'none',
                  transition:   'all 0.25s ease',
                })}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--white)' }}
                onMouseLeave={e => {}}
              >
                <span style={{ color: 'var(--cyan)', opacity: 0.45, fontSize: '0.6rem', marginRight: '2px' }}>{link.code}/</span>
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Hamburger */}
          <button
            className="hamburger"
            onClick={() => setOpen(v => !v)}
            style={{ display: 'none', background: 'none', border: 'none', color: 'var(--cyan)', fontSize: '1.5rem', cursor: 'crosshair', alignItems: 'center' }}
          >
            {open ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{   opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{
              position:     'fixed',
              top:          '70px', left: 0, right: 0,
              zIndex:       999,
              background:   'rgba(6,15,30,0.97)',
              backdropFilter: 'blur(24px)',
              borderBottom: '1px solid rgba(0,212,255,0.18)',
              padding:      '0.5rem 1.5rem 1.5rem',
            }}
          >
            {NAV.map((link, i) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <NavLink
                  to={link.path}
                  end={link.path === '/'}
                  style={({ isActive }) => ({
                    display:     'flex',
                    alignItems:  'center',
                    gap:         '0.8rem',
                    padding:     '14px 0',
                    borderBottom:'1px solid rgba(0,212,255,0.08)',
                    textDecoration: 'none',
                    fontFamily:  'var(--font-mono)',
                    fontSize:    '0.88rem',
                    letterSpacing: '0.1em',
                    color:       isActive ? 'var(--cyan)' : 'var(--white)',
                    textTransform: 'uppercase',
                  })}
                >
                  <span style={{ color: 'var(--cyan)', opacity: 0.5, fontSize: '0.7rem' }}>{link.code}</span>
                  {link.label}
                </NavLink>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
