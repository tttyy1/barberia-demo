import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Servicios from './components/Servicios.jsx'
import Testimonios from './components/Testimonios.jsx'
import Contacto from './components/Contacto.jsx'
import Footer from './components/Footer.jsx'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Servicios />
      <Testimonios />
      <Contacto />
      <Footer />
    </main>
  )
}