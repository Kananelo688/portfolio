import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar  from './components/Navbar'
import Footer  from './components/Footer'
import Home       from './pages/Home'
import Experience from './pages/Experience'
import Education  from './pages/Education'
import Skills     from './pages/Skills'
import Projects   from './pages/Projects'
import Blog       from './pages/Blog'

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/"           element={<Home />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/education"  element={<Education />} />
        <Route path="/skills"     element={<Skills />} />
        <Route path="/projects"   element={<Projects />} />
        <Route path="/blog"       element={<Blog />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="grid-bg" />
      <Navbar />
      <AnimatedRoutes />
      <Footer />
    </BrowserRouter>
  )
}
