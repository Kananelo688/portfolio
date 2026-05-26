import { motion } from 'framer-motion'
import { FiBriefcase, FiCalendar, FiMapPin, FiChevronRight } from 'react-icons/fi'
import { experiences } from '../data/portfolioData'

const page = {
  initial:    { opacity: 0 },
  animate:    { opacity: 1, transition: { duration: 0.4 } },
  exit:       { opacity: 0, transition: { duration: 0.25 } },
}

const TYPE_COLORS = {
  Research: '#00d4ff',
  Teaching: '#00ff88',
  Industry: '#ff9f43',
}

export default function Experience() {
  return (
    <motion.div variants={page} initial="initial" animate="animate" exit="exit">
      <div className="page-wrapper">
        <div className="container section">

          {/* Header */}
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}>
            <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.78rem', color:'var(--cyan)', letterSpacing:'0.2em', marginBottom:'0.75rem' }}>
              {'> cat ./experience.log'}
            </p>
            <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem, 5vw, 3.2rem)', fontWeight:800, color:'var(--white)', marginBottom:'0.5rem', letterSpacing:'0.05em' }}>
              EXPERIENCE<span style={{ color:'var(--cyan)', textShadow:'var(--glow-md)' }}>.</span>
            </h1>
            <p style={{ color:'var(--white-dim)', maxWidth:'560px', lineHeight:1.8, marginBottom:'3.5rem' }}>
              Research, teaching, and industry roles that have shaped my engineering perspective.
            </p>
          </motion.div>

          {/* Timeline */}
          <div style={{ position:'relative' }}>
            {/* Vertical line */}
            <div style={{
              position:'absolute', left:'20px', top:0, bottom:0,
              width:'1px',
              background:'linear-gradient(180deg, var(--cyan) 0%, rgba(0,212,255,0.1) 100%)',
              display:'block',
            }} />

            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity:0, x:-24 }}
                whileInView={{ opacity:1, x:0 }}
                viewport={{ once:true }}
                transition={{ delay: i * 0.12, duration:0.5 }}
                style={{ position:'relative', paddingLeft:'64px', marginBottom:'2.5rem' }}
              >
                {/* Dot */}
                <div style={{
                  position:'absolute', left:'10px', top:'22px',
                  width:'20px', height:'20px',
                  border:`2px solid ${TYPE_COLORS[exp.type] || 'var(--cyan)'}`,
                  background:'var(--bg-0)',
                  borderRadius:'50%',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  boxShadow:`0 0 10px ${TYPE_COLORS[exp.type] || 'var(--cyan)'}55`,
                }}>
                  <div style={{ width:'6px', height:'6px', borderRadius:'50%', background: TYPE_COLORS[exp.type] || 'var(--cyan)' }} />
                </div>

                {/* Card */}
                <div className="neon-card">
                  {/* Top row */}
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:'0.5rem', marginBottom:'0.9rem' }}>
                    <div>
                      <span style={{
                        fontFamily:'var(--font-mono)', fontSize:'0.66rem', letterSpacing:'0.12em',
                        color: TYPE_COLORS[exp.type] || 'var(--cyan)',
                        border:`1px solid ${TYPE_COLORS[exp.type] || 'var(--cyan)'}44`,
                        padding:'2px 8px',
                        marginBottom:'0.5rem',
                        display:'inline-block',
                      }}>
                        {exp.type.toUpperCase()}
                      </span>
                      <h3 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(0.88rem, 2vw, 1.05rem)', color:'var(--white)', letterSpacing:'0.04em', marginTop:'6px' }}>
                        {exp.role}
                      </h3>
                    </div>
                    <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.72rem', color:'var(--cyan)', display:'flex', alignItems:'center', gap:'5px', flexShrink:0 }}>
                      <FiCalendar size={12} /> {exp.period}
                    </div>
                  </div>

                  <div style={{ display:'flex', gap:'1.5rem', flexWrap:'wrap', marginBottom:'1rem' }}>
                    <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.76rem', color:'var(--gray-mid)', display:'flex', alignItems:'center', gap:'5px' }}>
                      <FiBriefcase size={12} /> {exp.org}
                    </span>
                    <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.76rem', color:'var(--gray-mid)', display:'flex', alignItems:'center', gap:'5px' }}>
                      <FiMapPin size={12} /> {exp.location}
                    </span>
                  </div>

                  <p style={{ color:'var(--white-dim)', fontSize:'0.91rem', lineHeight:1.85, marginBottom:'1.25rem' }}>
                    {exp.description}
                  </p>

                  {/* Contributions */}
                  <div style={{ marginBottom:'1.25rem' }}>
                    <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.68rem', color:'var(--cyan)', letterSpacing:'0.12em', marginBottom:'0.6rem' }}>
                      KEY CONTRIBUTIONS
                    </p>
                    {exp.contributions.map((c, j) => (
                      <div key={j} style={{ display:'flex', alignItems:'flex-start', gap:'8px', marginBottom:'5px' }}>
                        <FiChevronRight size={13} style={{ color:'var(--cyan)', flexShrink:0, marginTop:'3px' }} />
                        <span style={{ color:'var(--white-dim)', fontSize:'0.88rem', lineHeight:1.7 }}>{c}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div style={{ display:'flex', flexWrap:'wrap', gap:'0.45rem' }}>
                    {exp.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
