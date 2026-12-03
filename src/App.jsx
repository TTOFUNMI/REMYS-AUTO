import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Vehicles from './components/Vehicles'
import WhyChooseRemyAutos from './components/WhyRemyAutos'
import Contacts from './components/Contact'
import FAQ from './components/FAQ'
import ContactForm from './components/Contactform'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import VehicleDetails from './components/VehicleDetails'
import Favourites from './pages/Favourites'

function Home() {
  return (
    <>
      <Hero />
      <div className="content">
        <Vehicles featuredOnly/>
        <WhyChooseRemyAutos />
        <Contacts />
        <FAQ />
        <ContactForm />
        <Newsletter />
        <Footer />
      </div>
    </>
  )
}

function App() {
  return (
    <div className="thePage">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/vehicle/:id" element={<VehicleDetails />} />
        <Route path="/favourites" element={<Favourites />} />
      </Routes>
    </div>
  )
}

export default App
