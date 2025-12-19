import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import DayOut from "./pages/DayOut"
import Accommodation from "./pages/Accommodation"
import Camping from "./pages/Camping"
import MapPage from "./pages/Map"
import Contact from "./pages/Contact"
import Resort from "./resort/Resort"
import { Toaster } from "react-hot-toast"
import Gallery from "./resort/Gallery"
import Awards from "./resort/Awards"
import AccomodationDetails from "./pages/AccommodationDetails"
import Testimonial from "./components/Testimonial"
import CoctailPackages from "./pages/CoctailPackages"
import DayOutDetails from "./pages/DayOutDetails"
import Terms from "./pages/Terms"
import Privacy from "./pages/Privacy"

function Layout() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/testimonial" element={<Testimonial />} />

        <Route path="/resort/*" element={<Resort />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/gallery/awards" element={<Awards />} />

        <Route path="/dayout" element={<DayOut />} />
        <Route path="/dayout-details" element={<DayOutDetails />} />

        <Route path="/accommodation" element={<Accommodation />} />
        <Route
          path="/accomodation-details"
          element={<AccomodationDetails />}
        />

        <Route path="/camping" element={<Camping />} />
        <Route path="/cocktail-packages" element={<CoctailPackages />} />

        <Route path="/map" element={<MapPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Toaster />
      <Layout />
    </BrowserRouter>
  )
}
