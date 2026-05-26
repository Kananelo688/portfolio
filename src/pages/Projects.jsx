import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiExternalLink, FiFileText, FiChevronDown, FiChevronUp } from 'react-icons/fi'
import { projects } from '../data/portfolioData'

const page = {
  initial:    { opacity: 0 },
  animate:    { opacity: 1, transition: { duration: 0.4 } },
  exit:       { opacity: 0, transition: { duration: 0.25 } },
}

const CATS = ['All', ...Array.from(new Set(projects.map(p => p.category)))]

function ProjectCard({ project, i }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      layout
      initial={{ opacity:0, y:24 }}
      whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true }}
      transition={{ delay: i * 0.1, duration:0.45 }}
    >
      <div className="neon-card" style={{ cursor:'default' }}>

        {/* Top */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:'1rem', flexWrap:'wrap', marginBottom:'0.85rem' }}>
          <div>
            <div style={{ display:'flex', gap:'0.5rem', marginBottom:'0.55rem', flexWrap:'wrap' }}>
              <span className="tag" style={{ fontSize:'0.65rem', color:'var(--gray-mid)', borderColor:'var(--border)' }}>
                {project.category}
              </span>
              <span className="tag" style={{
                fontSize:'0.65rem',
                color: project.status === 'Completed' ? 'var(--green)' : 'var(--cyan)',
                borderColor: project.status === 'Completed' ? 'rgba(0,255,136,0.3)' : 'var(--border)',
                background:  project.status === 'Completed' ? 'rgba(0,255,136,0.07)' : 'var(--cyan-dim)',
              }}>
                ● {project.status}
              </span>
            </div>
            <h3 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(0.82rem, 1.8vw, 0.98rem)', color:'var(--white)', letterSpacing:'0.04em', lineHeight:1.4 }}>
              {project.title}
            </h3>
          </div>

          {project.report && (
            <a
              href={project.report}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neon"
              style={{ padding:'6px 14px', fontSize:'0.7rem', flexShrink:0 }}
            >
              <FiFileText size={12} /> Report
            </a>
          )}
        </div>

        {/* Meta */}
        <div style={{ display:'flex', gap:'1.5rem', flexWrap:'wrap', marginBottom:'0.9rem' }}>
          <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.73rem', color:'var(--gray-mid)' }}>
            Role: <span style={{ color:'var(--white-dim)' }}>{project.role}</span>
          </span>
          {project.supervisor && (
            <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.73rem', color:'var(--gray-mid)' }}>
              Supervisor: <span style={{ color:'var(--white-dim)' }}>{project.supervisor}</span>
            </span>
          )}
        </div>

        {/* Description */}
        <p style={{ color:'var(--white-dim)', fontSize:'0.9rem', lineHeight:1.85, marginBottom:'1rem' }}>
          {expanded ? project.description : project.description.slice(0, 160) + '…'}
        </p>

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded(v => !v)}
          style={{ background:'none', border:'none', color:'var(--cyan)', fontFamily:'var(--font-mono)', fontSize:'0.72rem', letterSpacing:'0.08em', cursor:'crosshair', display:'flex', alignItems:'center', gap:'5px', marginBottom:'1rem', padding:0 }}
        >
          {expanded ? <><FiChevronUp size={13}/> SHOW LESS</> : <><FiChevronDown size={13}/> READ MORE</>}
        </button>

        {/* Tags */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:'0.45rem' }}>
          {project.tags.map(t => <span key={t} className="tag" style={{ fontSize:'0.7rem' }}>{t}</span>)}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter)

  return (
    <motion.div variants={page} initial="initial" animate="animate" exit="exit">
      <div className="page-wrapper">
        <div className="container section">

          {/* Header */}
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}>
            <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.78rem', color:'var(--cyan)', letterSpacing:'0.2em', marginBottom:'0.75rem' }}>
              {'> ls ./projects/'}
            </p>
            <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem, 5vw, 3.2rem)', fontWeight:800, color:'var(--white)', marginBottom:'0.5rem', letterSpacing:'0.05em' }}>
              PROJECTS<span style={{ color:'var(--cyan)', textShadow:'var(--glow-md)' }}>.</span>
            </h1>
            <p style={{ color:'var(--white-dim)', maxWidth:'560px', lineHeight:1.8, marginBottom:'2.5rem' }}>
              Research and engineering projects spanning radar, 6G networks, IoT, and signal processing.
            </p>
          </motion.div>

          {/* Filter tabs */}
          <div style={{ display:'flex', flexWrap:'wrap', gap:'0.5rem', marginBottom:'2.5rem' }}>
            {CATS.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  background:    filter === cat ? 'rgba(0,212,255,0.1)' : 'transparent',
                  border:        `1px solid ${filter === cat ? 'var(--cyan)' : 'var(--border)'}`,
                  color:         filter === cat ? 'var(--cyan)' : 'var(--gray-mid)',
                  fontFamily:    'var(--font-mono)',
                  fontSize:      '0.72rem',
                  letterSpacing: '0.07em',
                  padding:       '7px 14px',
                  cursor:        'crosshair',
                  textTransform: 'uppercase',
                  transition:    'var(--tr)',
                  boxShadow:     filter === cat ? 'var(--glow-sm)' : 'none',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div
            layout
            style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(340px, 1fr))', gap:'1.5rem' }}
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} i={i} />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Future projects placeholder */}
          <motion.div
            initial={{ opacity:0 }}
            whileInView={{ opacity:1 }}
            viewport={{ once:true }}
            style={{ marginTop:'2rem' }}
          >
            <div className="neon-card" style={{ textAlign:'center', padding:'2.5rem', borderStyle:'dashed', borderColor:'rgba(0,212,255,0.15)' }}>
              <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.78rem', color:'var(--gray-mid)', letterSpacing:'0.12em' }}>
                {'// MORE PROJECTS IN PROGRESS — CHECK BACK SOON'}
              </p>
              <a href="https://github.com/Kananelo688" target="_blank" rel="noopener noreferrer" style={{ display:'inline-flex', alignItems:'center', gap:'6px', marginTop:'1rem', fontFamily:'var(--font-mono)', fontSize:'0.78rem', color:'var(--cyan)', textDecoration:'none' }}>
                <FiExternalLink size={13} /> View GitHub for live code
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  )
}
