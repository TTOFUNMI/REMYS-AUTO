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
import AdminLogin from './admin/AdminLogin'
import AdminDashboard from './admin/AdminDashBoard'
import AdminVehicles from "./admin/AdminVehicles"
import AdminLayout from "./admin/AdminLayout"
import AdminEnquiries from "./admin/AdminEnquiries"
import NotFound from './components/NotFound'
import ScrollToTop from "./components/ScrollToTop"
import AdminSettings from "./admin/AdminSettings"
import SiteSEO from "./components/SiteSEO"

function Home() {
  return (
    <>
      <Hero />
      <div className="content">
        <Vehicles featuredOnly />
        <WhyChooseRemyAutos />
        <Contacts />
        <FAQ />
        <ContactForm />
        <Newsletter />
      </div>
    </>
  )
}

function MainLayout() {
  return (
    <div className="thePage">
      <ScrollToTop />
      <SiteSEO />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/vehicle/:id" element={<VehicleDetails />} />
        <Route path="/favourites" element={<Favourites />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/admin/login" element={<AdminLogin />} />

      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="vehicles" element={<AdminVehicles />} />
        <Route path="enquiries" element={<AdminEnquiries />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      <Route path="/*" element={<MainLayout />} />
    </Routes>
  )
}

export default App
