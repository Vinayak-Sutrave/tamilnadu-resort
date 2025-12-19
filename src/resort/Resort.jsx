import { Routes, Route, Link } from "react-router-dom"
import Amenities from "./Amenities"
import Careers from "./Careers"
import Gallery from "./Gallery"
import Awards from "./Awards"
import Restaurant from "./Restaurant"
import Reviews from "./Reviews"
import Activities from "./Activities"
import About from "./About"

export default function Resort() {
  return (
    <div className="p-10">

      <Routes>
        <Route path="about" element={<About />} />
        <Route path="about/amenities" element={<Amenities />} />
        <Route path="about/careers" element={<Careers />} />

        <Route path="gallery" element={<Gallery />} />
        <Route path="/gallery/awards" element={<Awards />} />

        <Route path="restaurant" element={<Restaurant />} />
        <Route path="restaurant/reviews" element={<Reviews />} />

        <Route path="activities" element={<Activities />} />
      </Routes>
    </div>
  )
}
