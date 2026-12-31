import { MotionConfig } from 'framer-motion'
import { About } from './components/About'
import { Background } from './components/Background'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'

export default function App() {
  return (
    // reducedMotion="user": jin users ne OS mein animations band ki hain, un ke liye motion kam ho jata hai
    <MotionConfig reducedMotion="user">
      <Background />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
