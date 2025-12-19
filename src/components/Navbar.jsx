import { useState, useRef } from "react"
import { Menu, X, ChevronDown } from "lucide-react"

const navLinkClass = (isActive) =>
  `relative pb-1 text-base transition-all duration-300
   ${isActive ? "after:w-full" : "after:w-0"}
   after:absolute after:left-0 after:-bottom-1 after:h-[2px]
   after:bg-white after:transition-all after:duration-300
   hover:after:w-full`

export default function Navbar() {
  const [showResortMenu, setShowResortMenu] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [mobileResortOpen, setMobileResortOpen] = useState(false)
  const [activeRoute, setActiveRoute] = useState("/")

  const hoverTimer = useRef(null)

  const handleMouseEnter = () => {
    clearTimeout(hoverTimer.current)
    setShowResortMenu(true)
  }

  const handleMouseLeave = () => {
    hoverTimer.current = setTimeout(() => {
      setShowResortMenu(false)
    }, 200)
  }

  const closeMobileMenu = () => {
    setMobileMenu(false)
    setMobileResortOpen(false)
  }

  const handleNavClick = (route) => {
    setActiveRoute(route)
    closeMobileMenu()
  }

  return (
    <>
      <nav className="sticky top-0 z-50 bg-black/70 backdrop-blur-md text-white px-4 sm:px-6 md:px-10 py-3 md:py-4 flex items-center">

        {/* Logo */}
        <a href="/" onClick={() => handleNavClick("/")}>
          <img src="/website_logo.png" alt="logo" className="w-17 h-17 md:w-16 md:h-16" />
        </a>

        {/* Center Nav - Desktop */}
        <div className="hidden md:flex gap-10 mx-auto items-center">

          {/* Resort */}
          <div
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <a className="cursor-pointer">Resort</a>

            {showResortMenu && (
              <div
                className="absolute left-1/2 top-12 -translate-x-1/2 w-[720px] bg-[#071c3a] p-8 grid grid-cols-4 gap-10 rounded-xl shadow-2xl"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div>
                  <a 
                    href="/resort/about" 
                    className={navLinkClass(activeRoute === "/resort/about")}
                    onClick={() => handleNavClick("/resort/about")}
                  >
                    About
                  </a>
                  <a 
                    href="/resort/about/amenities" 
                    className="block mt-2 text-sm hover:text-white/80"
                    onClick={() => handleNavClick("/resort/about/amenities")}
                  >
                    Amenities
                  </a>
                  <a 
                    href="/resort/about/careers" 
                    className="block text-sm hover:text-white/80"
                    onClick={() => handleNavClick("/resort/about/careers")}
                  >
                    Careers
                  </a>
                </div>

                <div>
                  <a 
                    href="/resort/gallery" 
                    className={navLinkClass(activeRoute === "/resort/gallery")}
                    onClick={() => handleNavClick("/resort/gallery")}
                  >
                    Gallery
                  </a>
                  <a 
                    href="/resort/gallery/awards" 
                    className="block mt-2 text-sm hover:text-white/80"
                    onClick={() => handleNavClick("/resort/gallery/awards")}
                  >
                    Awards
                  </a>
                </div>

                <div>
                  <a 
                    href="/resort/restaurant" 
                    className={navLinkClass(activeRoute === "/resort/restaurant")}
                    onClick={() => handleNavClick("/resort/restaurant")}
                  >
                    Restaurant
                  </a>
                  <a 
                    href="/resort/restaurant/reviews" 
                    className="block mt-2 text-sm hover:text-white/80"
                    onClick={() => handleNavClick("/resort/restaurant/reviews")}
                  >
                    Reviews
                  </a>
                </div>

                <div>
                  <a 
                    href="/resort/activities" 
                    className={navLinkClass(activeRoute === "/resort/activities")}
                    onClick={() => handleNavClick("/resort/activities")}
                  >
                    Activities
                  </a>
                </div>
              </div>
            )}
          </div>

          <a href="/dayout" className={navLinkClass(activeRoute === "/dayout")} onClick={() => handleNavClick("/dayout")}>
            Day Out
          </a>
          <a href="/accommodation" className={navLinkClass(activeRoute === "/accommodation")} onClick={() => handleNavClick("/accommodation")}>
            Accommodation
          </a>
          <a href="/camping" className={navLinkClass(activeRoute === "/camping")} onClick={() => handleNavClick("/camping")}>
            Camping
          </a>
          <a href="/map" className={navLinkClass(activeRoute === "/map")} onClick={() => handleNavClick("/map")}>
            Map
          </a>
          <a href="/contact" className={navLinkClass(activeRoute === "/contact")} onClick={() => handleNavClick("/contact")}>
            Contact
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="md:hidden ml-auto"
        >
          {mobileMenu ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenu && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0"
            onClick={closeMobileMenu}
          />
          
          {/* Menu Panel */}
          <div className="absolute top-[72px] left-0 right-0 bg-black/70 backdrop-blur-md text-white shadow-2xl max-h-[calc(100vh-72px)] overflow-y-auto">
            <div className="px-4 py-6 space-y-4">
              
              {/* Resort Section with Submenu */}
              <div className="border-b border-white/10 pb-4">
                <button
                  onClick={() => setMobileResortOpen(!mobileResortOpen)}
                  className="w-full flex items-center justify-between text-lg font-medium py-2"
                >
                  Resort
                  <ChevronDown 
                    size={20} 
                    className={`transition-transform duration-300 ${mobileResortOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                
                {mobileResortOpen && (
                  <div className="mt-3 ml-4 space-y-3">
                    <div className="space-y-2">
                      <a 
                        href="/resort/about" 
                        className="block text-base font-medium"
                        onClick={() => handleNavClick("/resort/about")}
                      >
                        About
                      </a>
                      <a 
                        href="/resort/about/amenities" 
                        className="block text-sm text-white/70 ml-3"
                        onClick={() => handleNavClick("/resort/about/amenities")}
                      >
                        Amenities
                      </a>
                      <a 
                        href="/resort/about/careers" 
                        className="block text-sm text-white/70 ml-3"
                        onClick={() => handleNavClick("/resort/about/careers")}
                      >
                        Careers
                      </a>
                    </div>

                    <div className="space-y-2">
                      <a 
                        href="/resort/gallery" 
                        className="block text-base font-medium"
                        onClick={() => handleNavClick("/resort/gallery")}
                      >
                        Gallery
                      </a>
                      <a 
                        href="/resort/gallery/awards" 
                        className="block text-sm text-white/70 ml-3"
                        onClick={() => handleNavClick("/resort/gallery/awards")}
                      >
                        Awards
                      </a>
                    </div>

                    <div className="space-y-2">
                      <a 
                        href="/resort/restaurant" 
                        className="block text-base font-medium"
                        onClick={() => handleNavClick("/resort/restaurant")}
                      >
                        Restaurant
                      </a>
                      <a 
                        href="/resort/restaurant/reviews" 
                        className="block text-sm text-white/70 ml-3"
                        onClick={() => handleNavClick("/resort/restaurant/reviews")}
                      >
                        Reviews
                      </a>
                    </div>

                    <div className="space-y-2">
                      <a 
                        href="/resort/activities" 
                        className="block text-base font-medium"
                        onClick={() => handleNavClick("/resort/activities")}
                      >
                        Activities
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Other Nav Links */}
              <a 
                href="/dayout" 
                className="block text-lg font-medium py-2 border-b border-white/10"
                onClick={() => handleNavClick("/dayout")}
              >
                Day Out
              </a>

              <a 
                href="/accommodation" 
                className="block text-lg font-medium py-2 border-b border-white/10"
                onClick={() => handleNavClick("/accommodation")}
              >
                Accommodation
              </a>

              <a 
                href="/camping" 
                className="block text-lg font-medium py-2 border-b border-white/10"
                onClick={() => handleNavClick("/camping")}
              >
                Camping
              </a>

              <a 
                href="/map" 
                className="block text-lg font-medium py-2 border-b border-white/10"
                onClick={() => handleNavClick("/map")}
              >
                Map
              </a>

              <a 
                href="/contact" 
                className="block text-lg font-medium py-2 border-b border-white/10"
                onClick={() => handleNavClick("/contact")}
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}