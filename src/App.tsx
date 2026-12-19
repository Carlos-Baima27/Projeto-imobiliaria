import About from './components/About'
import Collaboration from './components/Collaboration'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Newsletter from './components/Newsletter'
import Services from './components/Services'
import Spaces from './components/Spaces'
import { useScrollReveal } from './hooks/useScrollReveal'

function App() {
  useScrollReveal()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Spaces />
        <Services />
        <Collaboration />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}

export default App
