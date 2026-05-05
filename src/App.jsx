import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Contact from './components/Contact.jsx'
import ParticleBackground from './components/ParticleBackground.jsx'

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden">
      <ParticleBackground />
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </div>
  )
}
