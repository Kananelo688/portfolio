import { useState } from 'react'
import { motion } from 'framer-motion'
import { skills } from '../data/portfolioData'

const page = {
  initial:    { opacity: 0 },
  animate:    { opacity: 1, transition: { duration: 0.4 } },
  exit:       { opacity: 0, transition: { duration: 0.25 } },
}

function SkillBar({ name, level, delay }) {
  return (
    <motion.div
      initial={{ opacity:0, x:-16 }}
      whileInView={{ opacity:1, x:0 }}
      viewport={{ once:true }}
      transition={{ delay, duration:0.4 }}
      style={{ marginBottom:'1.1rem' }}
    >
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'5px' }}>
        <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.8rem', color:'var(--white)' }}>{name}</span>
        <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.72rem', color:'var(--cyan)' }}>{level}%</span>
      </div>
      <div style={{ height:'4px', background:'rgba(0,212,255,0.1)', borderRadius:'2px', overflow:'hidden' }}>
        <motion.div
          initial={{ width:0 }}
          whileInView={{ width:`${level}%` }}
          viewport={{ once:true }}
          transition={{ delay: delay + 0.1, duration:0.8, ease:'easeOut' }}
          style={{
            height:'100%',
            background:'linear-gradient(90deg, var(--cyan), var(--blue))',
            boxShadow:'var(--glow-sm)',
            borderRadius:'2px',
          }}
        />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0)
  const cats = skills.technical

  return (
    <motion.div variants={page} initial="initial" animate="animate" exit="exit">
      <div className="page-wrapper">
        <div className="container section">

          {/* Header */}
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}>
            <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.78rem', color:'var(--cyan)', letterSpacing:'0.2em', marginBottom:'0.75rem' }}>
              {'> ls ./skills --all'}
            </p>
            <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem, 5vw, 3.2rem)', fontWeight:800, color:'var(--white)', marginBottom:'0.5rem', letterSpacing:'0.05em' }}>
              SKILLS<span style={{ color:'var(--cyan)', textShadow:'var(--glow-md)' }}>.</span>
            </h1>
            <p style={{ color:'var(--white-dim)', maxWidth:'560px', lineHeight:1.8, marginBottom:'3.5rem' }}>
              A battle-tested stack spanning hardware, networks, ML, and software.
            </p>
          </motion.div>

          {/* Languages + Proficiency */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'2.5rem', marginBottom:'3.5rem' }}>
            <div>
              <h2 className="section-title" data-number="01">Languages</h2>
              {skills.languages.map((lang, i) => (
                <SkillBar key={lang.name} name={lang.name} level={lang.level} delay={i * 0.07} />
              ))}
            </div>

            {/* Tools cloud */}
            <div>
              <h2 className="section-title" data-number="02">Tools & Libraries</h2>
              <div style={{ display:'flex', flexWrap:'wrap', gap:'0.55rem' }}>
                {skills.tools.map((t, i) => (
                  <motion.span
                    key={t}
                    className="tag"
                    initial={{ opacity:0, scale:0.85 }}
                    whileInView={{ opacity:1, scale:1 }}
                    viewport={{ once:true }}
                    transition={{ delay: i * 0.04 }}
                    style={{ fontSize:'0.78rem', padding:'5px 12px', cursor:'default' }}
                    whileHover={{ scale:1.06, borderColor:'var(--cyan)', boxShadow:'var(--glow-sm)' }}
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>

          {/* Technical domains — tabbed */}
          <div style={{ marginBottom:'3.5rem' }}>
            <h2 className="section-title" data-number="03">Technical Domains</h2>

            {/* Tabs */}
            <div style={{ display:'flex', flexWrap:'wrap', gap:'0.5rem', marginBottom:'1.75rem' }}>
              {cats.map((cat, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  style={{
                    background:   activeTab === i ? 'rgba(0,212,255,0.1)' : 'transparent',
                    border:       `1px solid ${activeTab === i ? 'var(--cyan)' : 'var(--border)'}`,
                    color:        activeTab === i ? 'var(--cyan)' : 'var(--gray-mid)',
                    fontFamily:   'var(--font-mono)',
                    fontSize:     '0.74rem',
                    letterSpacing:'0.08em',
                    padding:      '8px 16px',
                    cursor:       'crosshair',
                    textTransform:'uppercase',
                    transition:   'var(--tr)',
                    boxShadow:    activeTab === i ? 'var(--glow-sm)' : 'none',
                  }}
                >
                  {cat.category.split('&')[0].trim()}
                </button>
              ))}
            </div>

            {/* Tab panel */}
            <motion.div
              key={activeTab}
              initial={{ opacity:0, y:10 }}
              animate={{ opacity:1, y:0 }}
              transition={{ duration:0.25 }}
              className="neon-card"
            >
              <h3 style={{ fontFamily:'var(--font-display)', fontSize:'0.88rem', color:'var(--cyan)', letterSpacing:'0.1em', marginBottom:'1.25rem' }}>
                {cats[activeTab].category.toUpperCase()}
              </h3>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:'0.55rem' }}>
                {cats[activeTab].items.map((item, i) => (
                  <div key={i} style={{ display:'flex', alignItems:'center', gap:'9px', padding:'7px 0', borderBottom:'1px solid rgba(0,212,255,0.06)' }}>
                    <span style={{ color:'var(--cyan)', fontSize:'0.7rem', fontFamily:'var(--font-mono)' }}>▸</span>
                    <span style={{ color:'var(--white-dim)', fontSize:'0.88rem' }}>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Soft skills */}
          <div>
            <h2 className="section-title" data-number="04">Professional Skills</h2>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(260px, 1fr))', gap:'1rem' }}>
              {skills.soft.map((s, i) => (
                <motion.div
                  key={i}
                  className="neon-card"
                  initial={{ opacity:0, y:18 }}
                  whileInView={{ opacity:1, y:0 }}
                  viewport={{ once:true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <h4 style={{ fontFamily:'var(--font-display)', fontSize:'0.78rem', color:'var(--cyan)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'0.6rem' }}>
                    {s.name}
                  </h4>
                  <p style={{ color:'var(--white-dim)', fontSize:'0.88rem', lineHeight:1.8 }}>
                    {s.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  )
}
