import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Contact from './components/Contact.jsx'
import ParticleBackground from './components/ParticleBackground.jsx'

function Divider() {
  return <hr className="mx-auto w-full border-t border-white/[0.08]" />
}

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden">
      <ParticleBackground />
      <Header />
      <main>
        <Hero />
        <Projects />
        <Divider />
        <Skills />
        <Divider />
        <Experience />
        <Divider />
      </main>
      <Contact />
    </div>
  )
}
