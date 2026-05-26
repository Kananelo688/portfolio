import { motion } from 'framer-motion'
import { FiCalendar, FiMapPin, FiDownload, FiCheck } from 'react-icons/fi'
import { education } from '../data/portfolioData'

const page = {
  initial:    { opacity: 0 },
  animate:    { opacity: 1, transition: { duration: 0.4 } },
  exit:       { opacity: 0, transition: { duration: 0.25 } },
}

export default function Education() {
  return (
    <motion.div variants={page} initial="initial" animate="animate" exit="exit">
      <div className="page-wrapper">
        <div className="container section">

          {/* Header */}
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}>
            <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.78rem', color:'var(--cyan)', letterSpacing:'0.2em', marginBottom:'0.75rem' }}>
              {'> cat ./education.log'}
            </p>
            <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem, 5vw, 3.2rem)', fontWeight:800, color:'var(--white)', marginBottom:'0.5rem', letterSpacing:'0.05em' }}>
              EDUCATION<span style={{ color:'var(--cyan)', textShadow:'var(--glow-md)' }}>.</span>
            </h1>
            <p style={{ color:'var(--white-dim)', maxWidth:'560px', lineHeight:1.8, marginBottom:'3.5rem' }}>
              Academic foundations that have built my engineering expertise.
            </p>
          </motion.div>

          {/* Cards */}
          <div style={{ display:'flex', flexDirection:'column', gap:'2rem' }}>
            {education.map((edu, i) => (
              <motion.div
                key={edu.id}
                initial={{ opacity:0, y:28 }}
                whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }}
                transition={{ delay: i * 0.15, duration:0.5 }}
              >
                <div className="neon-card" style={{ padding:'2.25rem' }}>
                  <div style={{ display:'grid', gridTemplateColumns:'auto 1fr', gap:'2rem', alignItems:'start' }}>

                    {/* Badge */}
                    <div style={{
                      width:'72px', height:'72px',
                      border:'2px solid var(--border-bright)',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      fontFamily:'var(--font-display)',
                      fontSize:'1rem', fontWeight:900,
                      color:'var(--cyan)',
                      textShadow:'var(--glow-sm)',
                      boxShadow:'var(--glow-sm)',
                      flexShrink:0,
                    }}>
                      {edu.badge}
                    </div>

                    <div>
                      <div style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:'0.5rem', marginBottom:'0.5rem' }}>
                        <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(0.9rem, 2.2vw, 1.1rem)', color:'var(--white)', letterSpacing:'0.04em' }}>
                          {edu.degree}
                        </h2>
                        <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.72rem', color:'var(--cyan)', display:'flex', alignItems:'center', gap:'5px', flexShrink:0 }}>
                          <FiCalendar size={12} /> {edu.period}
                        </span>
                      </div>

                      <div style={{ display:'flex', gap:'1.5rem', flexWrap:'wrap', marginBottom:'1rem' }}>
                        <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.76rem', color:'var(--gray-mid)', display:'flex', alignItems:'center', gap:'5px' }}>
                          🎓 {edu.institution}
                        </span>
                        <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.76rem', color:'var(--gray-mid)', display:'flex', alignItems:'center', gap:'5px' }}>
                          <FiMapPin size={12} /> {edu.location}
                        </span>
                      </div>

                      <p style={{ color:'var(--white-dim)', fontSize:'0.91rem', lineHeight:1.85, marginBottom:'1.25rem' }}>
                        {edu.description}
                      </p>

                      {/* Highlights */}
                      <div style={{ marginBottom:'1.5rem' }}>
                        <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.68rem', color:'var(--cyan)', letterSpacing:'0.12em', marginBottom:'0.7rem' }}>
                          HIGHLIGHTS
                        </p>
                        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:'0.45rem' }}>
                          {edu.highlights.map((h, j) => (
                            <div key={j} style={{ display:'flex', alignItems:'flex-start', gap:'8px' }}>
                              <FiCheck size={13} style={{ color:'var(--cyan)', flexShrink:0, marginTop:'3px' }} />
                              <span style={{ color:'var(--white-dim)', fontSize:'0.86rem', lineHeight:1.65 }}>{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Transcript download */}
                      {edu.transcript && (
                        <a
                          href={edu.transcript}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-neon"
                          style={{ display:'inline-flex', padding:'8px 18px', fontSize:'0.74rem' }}
                        >
                          <FiDownload size={13} /> Transcript
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Cert placeholder */}
          <motion.div
            initial={{ opacity:0, y:20 }}
            whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }}
            style={{ marginTop:'3rem' }}
          >
            <div className="neon-card" style={{ textAlign:'center', padding:'2.5rem', borderStyle:'dashed' }}>
              <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.78rem', color:'var(--gray-mid)', letterSpacing:'0.14em' }}>
                {'// CERTIFICATIONS & PROFESSIONAL DEVELOPMENT — COMING SOON'}
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  )
}
