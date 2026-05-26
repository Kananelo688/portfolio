import { motion } from 'framer-motion'
import { FiRss, FiTwitter, FiGithub } from 'react-icons/fi'
import { personal } from '../data/portfolioData'

const page = {
  initial:    { opacity: 0 },
  animate:    { opacity: 1, transition: { duration: 0.4 } },
  exit:       { opacity: 0, transition: { duration: 0.25 } },
}

const TOPICS = [
  '6G & Next-Gen Networks',
  'Cybersecurity Insights',
  'AI / ML Engineering',
  'Embedded Systems & IoT',
  'Radar Signal Processing',
  'Career in African Tech',
]

export default function Blog() {
  return (
    <motion.div variants={page} initial="initial" animate="animate" exit="exit">
      <div className="page-wrapper">
        <div className="container section">

          {/* Header */}
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}>
            <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.78rem', color:'var(--cyan)', letterSpacing:'0.2em', marginBottom:'0.75rem' }}>
              {'> cat ./blog/index.md'}
            </p>
            <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem, 5vw, 3.2rem)', fontWeight:800, color:'var(--white)', marginBottom:'0.5rem', letterSpacing:'0.05em' }}>
              BLOG<span style={{ color:'var(--cyan)', textShadow:'var(--glow-md)' }}>.</span>
            </h1>
          </motion.div>

          {/* Coming soon panel */}
          <motion.div
            initial={{ opacity:0, scale:0.97 }}
            animate={{ opacity:1, scale:1 }}
            transition={{ delay:0.2, duration:0.5 }}
            style={{ maxWidth:'700px', margin:'3rem auto', textAlign:'center' }}
          >
            <div className="neon-card" style={{ padding:'4rem 2.5rem' }}>
              <div style={{ fontSize:'3.5rem', marginBottom:'1.5rem', animation:'float 4s ease-in-out infinite' }}>
                <FiRss style={{ color:'var(--cyan)', filter:'drop-shadow(0 0 12px var(--cyan))' }} />
              </div>

              <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.2rem, 3vw, 1.8rem)', color:'var(--cyan)', textShadow:'var(--glow-sm)', letterSpacing:'0.1em', marginBottom:'1rem' }}>
                COMING SOON
              </h2>

              <p style={{ color:'var(--white-dim)', lineHeight:1.9, fontSize:'0.96rem', maxWidth:'480px', margin:'0 auto 2rem' }}>
                I'm building a space to share deep-dives into engineering topics, research findings, tech news, and lessons from the field. Subscribe to stay updated.
              </p>

              {/* Topics preview */}
              <div style={{ marginBottom:'2.5rem' }}>
                <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.68rem', color:'var(--gray-mid)', letterSpacing:'0.14em', marginBottom:'0.9rem' }}>
                  PLANNED TOPICS
                </p>
                <div style={{ display:'flex', flexWrap:'wrap', gap:'0.55rem', justifyContent:'center' }}>
                  {TOPICS.map(t => <span key={t} className="tag" style={{ fontSize:'0.75rem' }}>{t}</span>)}
                </div>
              </div>

              {/* Notify via socials */}
              <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.75rem', color:'var(--gray-mid)', marginBottom:'1rem', letterSpacing:'0.08em' }}>
                GET NOTIFIED VIA
              </p>
              <div style={{ display:'flex', gap:'0.75rem', justifyContent:'center', flexWrap:'wrap' }}>
                <a href={personal.social.twitter} target="_blank" rel="noopener noreferrer" className="btn-neon" style={{ padding:'9px 18px', fontSize:'0.76rem' }}>
                  <FiTwitter /> X / Twitter
                </a>
                <a href={personal.social.github} target="_blank" rel="noopener noreferrer" className="btn-neon" style={{ padding:'9px 18px', fontSize:'0.76rem' }}>
                  <FiGithub /> GitHub
                </a>
                <a href={`mailto:${personal.contact.email}?subject=Blog Subscription`} className="btn-neon btn-primary" style={{ padding:'9px 18px', fontSize:'0.76rem' }}>
                  Email Me
                </a>
              </div>
            </div>
          </motion.div>

          {/* Filler cards — post skeletons */}
          <motion.div
            initial={{ opacity:0 }}
            whileInView={{ opacity:1 }}
            viewport={{ once:true }}
            style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:'1.25rem', opacity:0.3 }}
          >
            {[1,2,3].map(n => (
              <div key={n} className="neon-card" style={{ padding:'1.5rem' }}>
                <div style={{ height:'10px', background:'rgba(0,212,255,0.15)', borderRadius:'4px', marginBottom:'0.75rem', width:'60%' }} />
                <div style={{ height:'8px', background:'rgba(255,255,255,0.07)', borderRadius:'4px', marginBottom:'0.5rem' }} />
                <div style={{ height:'8px', background:'rgba(255,255,255,0.05)', borderRadius:'4px', width:'75%' }} />
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </motion.div>
  )
}
