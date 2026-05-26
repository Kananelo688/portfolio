import { motion } from 'framer-motion'
import { Link }   from 'react-router-dom'
import { FiDownload, FiArrowRight, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi'
import ParticleCanvas from '../components/ParticleCanvas'
import { useTypewriter } from '../components/useTypewriter'
import { personal, stats, visions, skills } from '../data/portfolioData'

const fade = (delay = 0) => ({
  initial:    { opacity: 0, y: 22 },
  animate:    { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: 'easeOut' },
})

const page = {
  initial:    { opacity: 0 },
  animate:    { opacity: 1, transition: { duration: 0.4 } },
  exit:       { opacity: 0, transition: { duration: 0.25 } },
}

export default function Home() {
  const typed = useTypewriter(personal.taglines)

  return (
    <motion.div variants={page} initial="initial" animate="animate" exit="exit">
      <ParticleCanvas />

      <div className="page-wrapper" style={{ position: 'relative', zIndex: 1 }}>

        {/* ── HERO ─────────────────────────────────────────── */}
        <section style={{
          minHeight: 'calc(100vh - 70px)',
          display:   'flex',
          alignItems:'center',
          padding:   '4rem 0 3rem',
        }}>
          <div className="container">
            <motion.p {...fade(0.15)} style={{ fontFamily:'var(--font-mono)', fontSize:'0.82rem', color:'var(--cyan)', letterSpacing:'0.2em', marginBottom:'1.2rem' }}>
              {'> INITIALIZING PORTFOLIO_SYS...'}
            </motion.p>

            {/* Glitch name */}
            <motion.div {...fade(0.25)} style={{ marginBottom:'0.75rem' }}>
              <div className="glitch-wrap">
                <h1
                  className="glitch-main"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize:   'clamp(2.8rem, 9vw, 6rem)',
                    fontWeight: 900,
                    lineHeight: 1.0,
                    letterSpacing: '0.02em',
                    color: 'var(--white)',
                  }}
                >
                  KANANELO<br />
                  <span style={{ color:'var(--cyan)', textShadow:'var(--glow-md)' }}>CHABELI</span>
                </h1>
                <h1
                  className="glitch-layer"
                  aria-hidden="true"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize:   'clamp(2.8rem, 9vw, 6rem)',
                    fontWeight: 900,
                    lineHeight: 1.0,
                    letterSpacing: '0.02em',
                    color: 'var(--white)',
                  }}
                >
                  KANANELO<br />
                  <span style={{ color:'var(--cyan)' }}>CHABELI</span>
                </h1>
              </div>
            </motion.div>

            {/* Typewriter */}
            <motion.div {...fade(0.4)} style={{
              fontFamily: 'var(--font-mono)',
              fontSize:   'clamp(0.95rem, 2.5vw, 1.25rem)',
              color:      'var(--gray-mid)',
              marginBottom:'2rem',
              minHeight:  '1.8rem',
            }}>
              <span style={{ color:'var(--cyan)', marginRight:'6px' }}>$</span>
              {typed}
              <span style={{ animation:'blink 1s infinite', color:'var(--cyan)' }}>_</span>
            </motion.div>

            <motion.p {...fade(0.55)} style={{
              fontSize:    '1.02rem',
              color:       'var(--white-dim)',
              maxWidth:    '560px',
              lineHeight:  1.85,
              marginBottom:'2.5rem',
            }}>
              {personal.bio[0]}
            </motion.p>

            <motion.div {...fade(0.7)} style={{ display:'flex', gap:'1rem', flexWrap:'wrap' }}>
              <Link to="/projects" className="btn-neon btn-primary">
                <FiArrowRight /> View Projects
              </Link>
              <a href={personal.cv} target="_blank" rel="noopener noreferrer" className="btn-neon">
                <FiDownload /> Download CV
              </a>
              <a href={`mailto:${personal.contact.email}`} className="btn-neon">
                <FiMail /> Contact
              </a>
            </motion.div>
          </div>
        </section>

        {/* ── STATS STRIP ──────────────────────────────────── */}
        <div style={{ borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)', background:'rgba(10,22,40,0.55)', padding:'2rem 0' }}>
          <div className="container">
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(140px, 1fr))', gap:'1.5rem', textAlign:'center' }}>
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity:0, y:16 }}
                  whileInView={{ opacity:1, y:0 }}
                  viewport={{ once:true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div style={{ fontFamily:'var(--font-display)', fontSize:'2.4rem', fontWeight:800, color:'var(--cyan)', textShadow:'var(--glow-sm)' }}>
                    {s.num}
                  </div>
                  <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.7rem', color:'var(--gray-mid)', letterSpacing:'0.1em', textTransform:'uppercase', marginTop:'4px' }}>
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* ── ABOUT ────────────────────────────────────────── */}
        <section className="section">
          <div className="container">
            <h2 className="section-title" data-number="00">About Me</h2>
            <div className="about-grid" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'3rem', alignItems:'start' }}>
              <div>
                {personal.bio.map((para, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity:0, y:18 }}
                    whileInView={{ opacity:1, y:0 }}
                    viewport={{ once:true }}
                    transition={{ delay: i * 0.1 }}
                    style={{ color:'var(--white-dim)', lineHeight:1.9, marginBottom:'1.25rem', fontSize:'0.96rem' }}
                  >
                    {para}
                  </motion.p>
                ))}
                <div style={{ display:'flex', gap:'0.75rem', marginTop:'1.5rem', flexWrap:'wrap' }}>
                  <a href={personal.social.github} target="_blank" rel="noopener noreferrer" className="btn-neon" style={{ padding:'8px 16px', fontSize:'0.75rem' }}>
                    <FiGithub /> GitHub
                  </a>
                  <a href={personal.social.linkedin} target="_blank" rel="noopener noreferrer" className="btn-neon" style={{ padding:'8px 16px', fontSize:'0.75rem' }}>
                    <FiLinkedin /> LinkedIn
                  </a>
                </div>
              </div>

              <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
                {/* Contact info card */}
                <motion.div
                  className="neon-card"
                  initial={{ opacity:0, x:20 }}
                  whileInView={{ opacity:1, x:0 }}
                  viewport={{ once:true }}
                  style={{ fontFamily:'var(--font-mono)', fontSize:'0.78rem', lineHeight:1.9 }}
                >
                  <div style={{ color:'var(--cyan)', fontSize:'0.68rem', letterSpacing:'0.18em', marginBottom:'0.75rem' }}>// CONTACT_INFO.json</div>
                  {[
                    ['email',    personal.contact.email,    `mailto:${personal.contact.email}`],
                    ['phone',    personal.contact.phone[0], null],
                    ['github',   'Kananelo688',              personal.social.github],
                    ['location', personal.contact.location, null],
                  ].map(([key, val, href]) => (
                    <div key={key} style={{ marginBottom:'4px' }}>
                      <span style={{ color:'var(--gray-mid)' }}>{key}:{' '}</span>
                      {href
                        ? <a href={href} target="_blank" rel="noopener noreferrer" style={{ color:'var(--cyan)', textDecoration:'none' }}>{val}</a>
                        : <span style={{ color:'var(--white)' }}>{val}</span>
                      }
                    </div>
                  ))}
                  <div style={{ marginTop:'6px' }}>
                    <span style={{ color:'var(--gray-mid)' }}>status:{' '}</span>
                    <span style={{ color:'var(--green)' }}>● {personal.contact.status}</span>
                  </div>
                </motion.div>

                {/* Top skills card */}
                <motion.div
                  className="neon-card"
                  initial={{ opacity:0, x:20 }}
                  whileInView={{ opacity:1, x:0 }}
                  viewport={{ once:true }}
                  transition={{ delay:0.1 }}
                >
                  <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.68rem', color:'var(--cyan)', letterSpacing:'0.18em', marginBottom:'0.85rem' }}>// TOP_TECHNOLOGIES</div>
                  <div style={{ display:'flex', flexWrap:'wrap', gap:'0.45rem' }}>
                    {skills.tools.slice(0, 10).map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ── VISIONS ──────────────────────────────────────── */}
        <section style={{ padding:'5rem 0', background:'rgba(10,22,40,0.35)' }}>
          <div className="container">
            <h2 className="section-title" data-number="01">My Visions</h2>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:'1.5rem' }}>
              {visions.map((v, i) => (
                <motion.div
                  key={i}
                  className="neon-card"
                  initial={{ opacity:0, y:28 }}
                  whileInView={{ opacity:1, y:0 }}
                  viewport={{ once:true }}
                  transition={{ delay: i * 0.12 }}
                >
                  <div style={{ fontSize:'2.2rem', marginBottom:'1rem' }}>{v.icon}</div>
                  <h3 style={{ fontFamily:'var(--font-display)', fontSize:'0.82rem', color:'var(--cyan)', letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:'0.75rem' }}>
                    {v.title}
                  </h3>
                  <p style={{ color:'var(--white-dim)', fontSize:'0.92rem', lineHeight:1.85 }}>{v.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── QUICK NAV ─────────────────────────────────────── */}
        <section className="section">
          <div className="container">
            <h2 className="section-title" data-number="02">Explore</h2>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))', gap:'1rem' }}>
              {[
                { label:'Experience', path:'/experience', sub:'Research & Industry' },
                { label:'Education',  path:'/education',  sub:'UCT & NUL' },
                { label:'Skills',     path:'/skills',     sub:'Tech Stack' },
                { label:'Projects',   path:'/projects',   sub:'5 Key Projects' },
                { label:'Blog',       path:'/blog',       sub:'Coming Soon' },
              ].map((item, i) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity:0, scale:0.94 }}
                  whileInView={{ opacity:1, scale:1 }}
                  viewport={{ once:true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link to={item.path} style={{ textDecoration:'none' }}>
                    <div className="neon-card" style={{ textAlign:'center', padding:'2rem 1.25rem', cursor:'crosshair' }}>
                      <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.62rem', color:'var(--cyan)', opacity:0.55, marginBottom:'0.5rem' }}>0{i + 1}</div>
                      <div style={{ fontFamily:'var(--font-display)', fontSize:'0.88rem', color:'var(--white)', letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:'0.35rem' }}>
                        {item.label}
                      </div>
                      <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.7rem', color:'var(--gray-mid)' }}>
                        {item.sub}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </motion.div>
  )
}
