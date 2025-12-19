import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"
import * as Icons from "lucide-react"
import Footer from "../components/Footer"
import { useNavigate } from "react-router-dom"
import Testimonial from "./Testimonial"

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

// Icons
const ChevronLeft = Icons.ChevronLeft
const ChevronRight = Icons.ChevronRight
const Tree = Icons.Tree || Icons.Leaf
const Leaf = Icons.Leaf || Icons.Tree
const Sun = Icons.Sun
const Droplets = Icons.Droplets
const Mountain = Icons.Mountain
const Sparkles = Icons.Sparkles
const Flower = Icons.Flower || Icons.Heart
const Bed = Icons.Bed
const Calendar = Icons.Calendar
const Tent = Icons.Tent
const Wine = Icons.Wine
const ChevronUp = Icons.ChevronUp
const Shield = Icons.Shield
const Users = Icons.Users
const Smartphone = Icons.Smartphone
const Utensils = Icons.Utensils
const Home = Icons.Home
const Activity = Icons.Activity
const Award = Icons.Award
const Heart = Icons.Heart
const Target = Icons.Target
const Sparkle = Icons.Sparkle
const Thermometer = Icons.Thermometer
const Droplet = Icons.Droplet
const Wifi = Icons.Wifi
const Cloud = Icons.Cloud
const Star = Icons.Star

const slides = [
  { img: "/landing_image_1.jpg", label: "Luxury Pool View" },
  { img: "/landing_image_2.jpg", label: "Mountain Facing Rooms" },
  { img: "/landing_image_3.jpg", label: "Sunset at Resort" },
  { img: "/landing_image_4.jpg", label: "Garden Walk Area" },
  { img: "/landing_image_5.jpg", label: "Premium Cottages" },
  { img: "/landing_image_6.jpg", label: "Night View Ambience" },
  { img: "/landing_image_7.jpg", label: "Family Outdoor Area" },
  { img: "/landing_image_8.jpg", label: "Restaurant View" },
]

export default function HeroSlider() {
  const [active, setActive] = useState(0)
  const [selectedPackage, setSelectedPackage] = useState(null)
  const imageRef = useRef(null)
  const aboutRef = useRef(null)
  const packagesRef = useRef(null)
  const safetyRef = useRef(null)
  const specialPackagesRef = useRef(null)
  const intervalRef = useRef(null)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)
  const navigate = useNavigate()

  // ✅ GSAP Animation for slider
  useEffect(() => {
    gsap.fromTo(
      imageRef.current,
      { opacity: 0.4, scale: 1.2 },
      { opacity: 1, scale: 1, duration: 0.8 }
    )
  }, [active])

  // ✅ GSAP Animations for all sections
  useEffect(() => {
    // About section animation
    gsap.fromTo(
      aboutRef.current,
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1, 
        delay: 0.5, 
        ease: "power2.out",
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Safety section animation
    gsap.fromTo(
      safetyRef.current,
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1,
        scrollTrigger: {
          trigger: safetyRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Special packages animation
    gsap.fromTo(
      specialPackagesRef.current,
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1,
        scrollTrigger: {
          trigger: specialPackagesRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Animate package cards with stagger
    const packages = document.querySelectorAll('[class*="package-"]')
    gsap.fromTo(packages,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)",
        delay: 0.5,
        scrollTrigger: {
          trigger: packagesRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Animate safety cards
    const safetyCards = document.querySelectorAll('.safety-card')
    gsap.fromTo(safetyCards,
      { scale: 0.9, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: safetyRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Animate special package cards
    const specialCards = document.querySelectorAll('.special-card')
    gsap.fromTo(specialCards,
      { x: -30, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: specialPackagesRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      }
    )

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  // ✅ Package Click Handler with GSAP Animation
  const handlePackageClick = (packageType) => {
    setSelectedPackage(packageType)
    
    gsap.fromTo(`.package-${packageType}`, 
      { scale: 0.95, opacity: 0.8 },
      { 
        scale: 1, 
        opacity: 1, 
        duration: 0.3, 
        ease: "power2.out",
        onComplete: () => {
          navigate(`/${packageType.toLowerCase().replace(' ', '-')}`)
        }
      }
    )
  }

  // ✅ Safe Slide Functions
  const prevSlide = () => {
    setActive((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
    resetAutoSlide()
  }

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % slides.length)
    resetAutoSlide()
  }

  // ✅ Auto Slide (Stable & Resettable)
  const startAutoSlide = () => {
    intervalRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length)
    }, 4000)
  }

  const resetAutoSlide = () => {
    clearInterval(intervalRef.current)
    startAutoSlide()
  }

  useEffect(() => {
    startAutoSlide()
    return () => clearInterval(intervalRef.current)
  }, [])

  // ✅ Keyboard Navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") nextSlide()
      if (e.key === "ArrowLeft") prevSlide()
    }

    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [])

  // ✅ Touch Swipe Support
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].clientX

    if (touchStartX.current - touchEndX.current > 50) nextSlide()
    if (touchEndX.current - touchStartX.current > 50) prevSlide()
  }

  return (
    <div className="relative overflow-hidden">
      {/* ✅ Hero Slider Section */}
      <div
        className="relative h-screen"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* ✅ Image */}
        <img
          ref={imageRef}
          src={slides[active].img}
          className="absolute inset-0 h-full w-full object-cover"
          alt={slides[active].label}
        />

        {/* ✅ Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/20"></div>

        {/* ✅ Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <Sparkles className="absolute top-10 left-10 w-8 h-8 text-emerald-300/40 animate-pulse" />
          <Flower className="absolute top-20 right-10 w-8 h-8 text-yellow-300/40 animate-pulse" />
          <Tree className="absolute bottom-20 left-10 w-8 h-8 text-green-300/40 animate-pulse" />
          <Mountain className="absolute bottom-10 right-20 w-8 h-8 text-blue-300/40 animate-pulse" />
        </div>

        {/* ✅ Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-6 z-50 cursor-pointer -translate-y-1/2 text-white bg-black/40 p-3 rounded-full hover:scale-110 hover:bg-black/60 transition-all duration-300 backdrop-blur-sm"
        >
          <ChevronLeft size={36} />
        </button>

        {/* ✅ Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-6 z-50 cursor-pointer -translate-y-1/2 text-white bg-black/40 p-3 rounded-full hover:scale-110 hover:bg-black/60 transition-all duration-300 backdrop-blur-sm"
        >
          <ChevronRight size={36} />
        </button>

        {/* ✅ Center Text */}
        <div className="relative h-full flex flex-col justify-center items-center text-white text-center px-4 z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-wider bg-gradient-to-r from-emerald-300 via-yellow-200 to-amber-200 bg-clip-text text-transparent">
            Welcome to Chili Pili Resort
          </h1>
          <p className="text-xl md:text-2xl font-light mb-6 text-cyan-100">
            Where Nature Meets Luxury
          </p>
          
          <p className="text-lg mt-2 bg-gradient-to-r from-emerald-600/60 to-cyan-600/60 backdrop-blur-sm px-8 py-3 rounded-full border border-emerald-400/30">
            {slides[active].label}
          </p>
        </div>

        {/* ✅ Dots */}
        <div className="absolute bottom-10 w-full flex justify-center gap-3 z-50">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setActive(i)
                resetAutoSlide()
              }}
              className={`h-2 w-2 md:h-3 md:w-3 rounded-full transition-all duration-300 ${
                active === i 
                  ? "bg-gradient-to-r from-emerald-400 to-cyan-400 scale-125" 
                  : "bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>

      {/* ✅ About Section */}
      <div ref={aboutRef} className="relative bg-gradient-to-br from-emerald-950 via-gray-900 to-cyan-950 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-cyan-500 rounded-full blur-3xl"></div>
        </div>

        {/* Floating Icons */}
        <div className="absolute inset-0 pointer-events-none">
          <Leaf className="absolute top-1/4 left-10 w-12 h-12 text-emerald-400/20 animate-float" />
          <Tree className="absolute top-1/3 right-20 w-10 h-10 text-green-400/20 animate-float-delay" />
          <Sun className="absolute bottom-1/4 left-20 w-14 h-14 text-yellow-400/20 animate-pulse" />
          <Droplets className="absolute bottom-1/3 right-10 w-12 h-12 text-cyan-400/20 animate-float" />
        </div>

        <div className="relative container mx-auto px-4 py-16 md:py-24">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-20">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-emerald-400"></div>
              <span className="text-emerald-400 font-semibold tracking-wider">OUR STORY</span>
              <div className="w-12 h-px bg-gradient-to-r from-emerald-400 to-transparent"></div>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-300 via-yellow-200 to-amber-200 bg-clip-text text-transparent">
              Aromas of Nature!
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Reviving childhood memories, embracing nature, and creating unforgettable experiences
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Left Column - Aromas of Nature */}
            <div className="relative group">
              {/* Card Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 to-cyan-900/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              
              {/* Card Content */}
              <div className="relative bg-gradient-to-br from-emerald-900/40 to-gray-900/40 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-500 hover:scale-[1.02]">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-emerald-700 to-emerald-900 rounded-xl">
                    <Tree className="w-8 h-8 text-emerald-300" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">
                    AROMAS OF NATURE!
                  </h3>
                </div>
                
                <p className="text-gray-200 leading-relaxed text-lg mb-6">
                  Started in the year 2010 solely to revive one's golden memories of Indian childhood spent in the Chili Pili Resort fields amidst the early mist filled with mischief, joy, fear of unknown excitement, adventure and sweet aroma of the mangoes blended in the fragrance of the wet mud.
                </p>
                
                <p className="text-gray-200 leading-relaxed text-lg">
                  Pass on these stories to their child, beloved ones, a friend or anyone who is yet to taste this sweet intoxication in their life.
                </p>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-emerald-500/10 rounded-full blur-xl"></div>
                <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl"></div>
              </div>
            </div>

            {/* Right Column - Going Eco */}
            <div className="relative group">
              {/* Card Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-900/30 to-teal-900/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              
              {/* Card Content */}
              <div className="relative bg-gradient-to-br from-green-900/40 to-gray-900/40 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-green-500/20 hover:border-green-400/40 transition-all duration-500 hover:scale-[1.02]">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-green-700 to-green-900 rounded-xl">
                    <Leaf className="w-8 h-8 text-green-300" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">
                    GOING ECO!
                  </h3>
                </div>
                
                <p className="text-gray-200 leading-relaxed text-lg mb-6">
                  Considering global warming at rise, we all manage must have taken steps to reduce life impact on our mother-earth. Most of the energy consumed at Chili Pili is renewable solar energy including heat and electricity.
                </p>
                
                <p className="text-gray-200 leading-relaxed text-lg mb-8">
                  Only of the used water is recycled, treated and used for gardening. Also our chefs use organic vegetables and fruits sourced from local farmers and markets. We welcome you to experience an eco friendly holiday.
                </p>

                {/* Eco Features */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="flex items-center gap-3 p-3 bg-green-900/30 rounded-lg">
                    <Sun className="w-5 h-5 text-yellow-400" />
                    <span className="text-green-300">Solar Energy</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-green-900/30 rounded-lg">
                    <Droplets className="w-5 h-5 text-cyan-400" />
                    <span className="text-green-300">Water Recycling</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-green-900/30 rounded-lg">
                    <Tree className="w-5 h-5 text-emerald-400" />
                    <span className="text-green-300">Organic Produce</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-green-900/30 rounded-lg">
                    <Flower className="w-5 h-5 text-pink-400" />
                    <span className="text-green-300">Eco Tourism</span>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -left-4 w-20 h-20 bg-green-500/10 rounded-full blur-xl"></div>
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-teal-500/10 rounded-full blur-xl"></div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 md:mt-24">
            <div className="text-center p-6 bg-gradient-to-b from-emerald-900/30 to-transparent rounded-xl border border-emerald-500/20">
              <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-2">13+</div>
              <div className="text-gray-300">Years of Excellence</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-b from-emerald-900/30 to-transparent rounded-xl border border-emerald-500/20">
              <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-2">100%</div>
              <div className="text-gray-300">Solar Powered</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-b from-emerald-900/30 to-transparent rounded-xl border border-emerald-500/20">
              <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-2">80%</div>
              <div className="text-gray-300">Water Recycled</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-b from-emerald-900/30 to-transparent rounded-xl border border-emerald-500/20">
              <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-2">Local</div>
              <div className="text-gray-300">Organic Sourcing</div>
            </div>
          </div>

          {/* Quote Section */}
          <div className="mt-16 text-center max-w-3xl mx-auto">
            <div className="text-2xl md:text-3xl text-emerald-300 italic mb-6">
              "Creating sustainable memories in harmony with nature"
            </div>
            <div className="flex items-center justify-center gap-4 text-emerald-400">
              <Leaf className="w-6 h-6" />
              <Tree className="w-6 h-6" />
              <Sun className="w-6 h-6" />
              <span>- Chili Pili Eco Initiative Team</span>
              <Sun className="w-6 h-6" />
              <Tree className="w-6 h-6" />
              <Leaf className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Safety Measures Section */}
      <div ref={safetyRef} className="relative bg-gradient-to-b from-emerald-950 via-gray-900 to-blue-950 py-20 px-4 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-10 w-80 h-80 bg-blue-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-10 w-80 h-80 bg-emerald-400 rounded-full blur-3xl"></div>
        </div>

        {/* Floating Safety Icons */}
        <div className="absolute inset-0 pointer-events-none">
          <Shield className="absolute top-20 left-10 w-16 h-16 text-blue-400/20 animate-pulse" />
          <Cloud className="absolute top-40 right-20 w-14 h-14 text-emerald-400/20 animate-float" />
          <Target className="absolute bottom-40 left-20 w-12 h-12 text-cyan-400/20 animate-float-delay" />
        </div>

        <div className="relative container mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-blue-400"></div>
              <Shield className="w-6 h-6 text-blue-400" />
              <span className="text-blue-400 font-semibold tracking-wider">SAFETY FIRST</span>
              <Shield className="w-6 h-6 text-blue-400" />
              <div className="w-12 h-px bg-gradient-to-r from-blue-400 to-transparent"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Your Safety <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Matters</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg">
              We've implemented strict safeguard operations to protect our guests and employees
            </p>
          </div>

          {/* Safety Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
            {/* Limited Bookings Card */}
            <div className="safety-card group relative bg-gradient-to-br from-blue-900/40 to-gray-900/40 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/20 hover:border-blue-400/40 transition-all duration-500 hover:scale-[1.02]">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-br from-blue-700 to-blue-900 rounded-xl">
                  <Users className="w-8 h-8 text-blue-300" />
                </div>
                <h3 className="text-xl font-bold text-white">Limited Bookings</h3>
              </div>
              <p className="text-gray-200 leading-relaxed">
                Bookings are limited to control the number of guests and ensure proper social distancing throughout the resort.
              </p>
              <div className="mt-6 flex items-center gap-2 text-blue-300">
                <div className="w-full h-px bg-gradient-to-r from-blue-500/50 to-transparent"></div>
                <span className="text-sm font-medium">CONTROLLED CAPACITY</span>
              </div>
            </div>

            {/* Going Online Card */}
            <div className="safety-card group relative bg-gradient-to-br from-purple-900/40 to-gray-900/40 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-500 hover:scale-[1.02]">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-br from-purple-700 to-purple-900 rounded-xl">
                  <Smartphone className="w-8 h-8 text-purple-300" />
                </div>
                <h3 className="text-xl font-bold text-white">Going Online</h3>
              </div>
              <p className="text-gray-200 leading-relaxed">
                All payments, room service orders, check-in and check-out are done online. Please carry your mobile phones and chargers along.
              </p>
              <div className="mt-6 flex items-center gap-2 text-purple-300">
                <div className="w-full h-px bg-gradient-to-r from-purple-500/50 to-transparent"></div>
                <span className="text-sm font-medium">CONTACTLESS SERVICE</span>
              </div>
            </div>

            {/* Hygiene + Restaurants Card */}
            <div className="safety-card group relative bg-gradient-to-br from-emerald-900/40 to-gray-900/40 backdrop-blur-sm rounded-2xl p-8 border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-500 hover:scale-[1.02]">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-br from-emerald-700 to-emerald-900 rounded-xl">
                  <Award className="w-8 h-8 text-emerald-300" />
                </div>
                <h3 className="text-xl font-bold text-white">Hygiene + Restaurants</h3>
              </div>
              <p className="text-gray-200 leading-relaxed mb-3">
                <span className="font-semibold text-emerald-300">ISO 22000 Certified</span>. Limited to 20% occupancy. Food served is UV and heat treated.
              </p>
              <p className="text-gray-200 leading-relaxed text-sm">
                Online menu and ordering only. All cutlery and crockery are washed and dried using an automated German machine at 90°C.
              </p>
              <div className="mt-6 flex items-center gap-2 text-emerald-300">
                <Thermometer className="w-4 h-4" />
                <span className="text-sm font-medium">90°C SANITIZATION</span>
              </div>
            </div>

            {/* Hygiene + Cottages Card */}
            <div className="safety-card group relative bg-gradient-to-br from-amber-900/40 to-gray-900/40 backdrop-blur-sm rounded-2xl p-8 border border-amber-500/20 hover:border-amber-400/40 transition-all duration-500 hover:scale-[1.02]">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-br from-amber-700 to-amber-900 rounded-xl">
                  <Home className="w-8 h-8 text-amber-300" />
                </div>
                <h3 className="text-xl font-bold text-white">Hygiene + Cottages</h3>
              </div>
              <p className="text-gray-200 leading-relaxed mb-3">
                All linen is washed with in-house industrial no-human-touch machines using 80°C hot water.
              </p>
              <p className="text-gray-200 leading-relaxed text-sm">
                Rooms are UV treated before check-in. More frequent cleaning and disinfecting of high-touch areas in our public spaces.
              </p>
              <div className="mt-6 flex items-center gap-2 text-amber-300">
                <Droplet className="w-4 h-4" />
                <span className="text-sm font-medium">80°C HOT WATER WASH</span>
              </div>
            </div>

            {/* Hygiene + Sports Card */}
            <div className="safety-card group relative bg-gradient-to-br from-cyan-900/40 to-gray-900/40 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-500 hover:scale-[1.02]">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-br from-cyan-700 to-cyan-900 rounded-xl">
                  <Activity className="w-8 h-8 text-cyan-300" />
                </div>
                <h3 className="text-xl font-bold text-white">Hygiene + Sports</h3>
              </div>
              <p className="text-gray-200 leading-relaxed">
                All sports and adventure equipment are sanitized and UV treated before every use. Enhanced social distancing and sanitization measures introduced in public spaces.
              </p>
              <div className="mt-6 flex items-center gap-2 text-cyan-300">
                <Sparkle className="w-4 h-4" />
                <span className="text-sm font-medium">UV TREATED EQUIPMENT</span>
              </div>
            </div>

            {/* Overall Safety Card */}
            <div className="safety-card group relative bg-gradient-to-br from-indigo-900/40 to-gray-900/40 backdrop-blur-sm rounded-2xl p-8 border border-indigo-500/20 hover:border-indigo-400/40 transition-all duration-500 hover:scale-[1.02]">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-br from-indigo-700 to-indigo-900 rounded-xl">
                  <Shield className="w-8 h-8 text-indigo-300" />
                </div>
                <h3 className="text-xl font-bold text-white">Our Commitment</h3>
              </div>
              <p className="text-gray-200 leading-relaxed">
                At Chili Pili Resort, we prioritize your health and safety above all. Our comprehensive safety protocols are regularly updated to meet global standards.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-indigo-900/30 rounded-lg">
                  <div className="text-lg font-bold text-white">24/7</div>
                  <div className="text-xs text-indigo-300">Medical Support</div>
                </div>
                <div className="text-center p-3 bg-indigo-900/30 rounded-lg">
                  <div className="text-lg font-bold text-white">100%</div>
                  <div className="text-xs text-indigo-300">Trained Staff</div>
                </div>
              </div>
            </div>
          </div>

          {/* Safety Assurance Banner */}
          <div className="relative bg-gradient-to-r from-blue-900/40 to-emerald-900/40 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-blue-500/30 hover:border-blue-400/50 transition-all duration-500 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-xl">
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Your Safety is Our Priority</h3>
                  <p className="text-gray-300">Experience luxury with complete peace of mind</p>
                </div>
              </div>
              <button className="bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 transform hover:scale-105 cursor-pointer">
                View Detailed Protocols
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Packages/Booking Section */}
      <div ref={packagesRef} className="relative bg-gradient-to-b from-gray-900 to-emerald-950 py-20 px-4 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-10 w-80 h-80 bg-emerald-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-10 w-80 h-80 bg-cyan-400 rounded-full blur-3xl"></div>
        </div>

        <div className="relative container mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-emerald-400"></div>
              <span className="text-emerald-400 font-semibold tracking-wider">PACKAGES</span>
              <div className="w-12 h-px bg-gradient-to-r from-emerald-400 to-transparent"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Choose Your <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Experience</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg">
              Select from our curated packages designed to provide unique experiences
            </p>
          </div>

          {/* Package Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {/* Accommodation Card */}
            <button 
              onClick={() => handlePackageClick('accommodation')}
              className="package-accommodation group relative h-72 rounded-2xl overflow-hidden cursor-pointer transform transition-all duration-500 hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-indigo-900/80 to-purple-900/80"></div>
              <div className="absolute top-6 right-6">
                <Bed className="w-16 h-16 text-white/20 group-hover:text-white/40 transition-colors duration-300 group-hover:scale-110" />
              </div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end items-start z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-px bg-white/50"></div>
                  <span className="text-white/70 text-sm font-medium tracking-wider">LUXURY STAY</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">ACCOMMODATION</h3>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-sm text-white/60">STARTING AT</span>
                  <span className="text-4xl font-bold text-white">₹5,990</span>
                </div>
                <p className="text-white/60 text-sm">Per Night</p>
                
                {/* Explore Button */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <div className="flex items-center gap-2 text-white/80 text-sm">
                    <span>Explore Packages</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
              
              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-emerald-400/30 transition-all duration-300 rounded-2xl"></div>
            </button>

            {/* Day-Out Card */}
            <button 
              onClick={() => handlePackageClick('dayout')}
              className="package-day-out group relative h-72 rounded-2xl overflow-hidden cursor-pointer transform transition-all duration-500 hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/80 via-teal-900/80 to-cyan-900/80"></div>
              <div className="absolute top-6 right-6">
                <Calendar className="w-16 h-16 text-white/20 group-hover:text-white/40 transition-colors duration-300 group-hover:scale-110" />
              </div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end items-start z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-px bg-white/50"></div>
                  <span className="text-white/70 text-sm font-medium tracking-wider">DAY EXPERIENCE</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">DAY-OUT</h3>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-sm text-white/60">STARTING AT</span>
                  <span className="text-4xl font-bold text-white">₹1,390</span>
                </div>
                <p className="text-white/60 text-sm">Per Person</p>
                
                {/* Explore Button */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <div className="flex items-center gap-2 text-white/80 text-sm">
                    <span>Explore Packages</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
              
              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-600/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-emerald-400/30 transition-all duration-300 rounded-2xl"></div>
            </button>

            {/* Camping Card */}
            <button 
              onClick={() => handlePackageClick('camping')}
              className="package-camping group relative h-72 rounded-2xl overflow-hidden cursor-pointer transform transition-all duration-500 hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-900/80 via-orange-900/80 to-red-900/80"></div>
              <div className="absolute top-6 right-6">
                <Tent className="w-16 h-16 text-white/20 group-hover:text-white/40 transition-colors duration-300 group-hover:scale-110" />
              </div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end items-start z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-px bg-white/50"></div>
                  <span className="text-white/70 text-sm font-medium tracking-wider">ADVENTURE</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">CAMPING</h3>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-sm text-white/60">STARTING AT</span>
                  <span className="text-4xl font-bold text-white">₹2,990</span>
                </div>
                <p className="text-white/60 text-sm">Per Night</p>
                
                {/* Explore Button */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <div className="flex items-center gap-2 text-white/80 text-sm">
                    <span>Explore Packages</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
              
              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-amber-600/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-emerald-400/30 transition-all duration-300 rounded-2xl"></div>
            </button>

            {/* Cocktail Packages Card */}
            <button 
              onClick={() => handlePackageClick('cocktail-packages')}
              className="package-cocktail-packages group relative h-72 rounded-2xl overflow-hidden cursor-pointer transform transition-all duration-500 hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-900/80 via-rose-900/80 to-purple-900/80"></div>
              <div className="absolute top-6 right-6">
                <Wine className="w-16 h-16 text-white/20 group-hover:text-white/40 transition-colors duration-300 group-hover:scale-110" />
              </div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end items-start z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-px bg-white/50"></div>
                  <span className="text-white/70 text-sm font-medium tracking-wider">PREMIUM BAR</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">COCKTAIL PACKAGES</h3>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-sm text-white/60">STARTING AT</span>
                  <span className="text-4xl font-bold text-white">₹2,390</span>
                </div>
                <p className="text-white/60 text-sm">Per Package</p>
                
                {/* Explore Button */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <div className="flex items-center gap-2 text-white/80 text-sm">
                    <span>Explore Packages</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
              
              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-pink-600/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-emerald-400/30 transition-all duration-300 rounded-2xl"></div>
            </button>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <p className="text-gray-300 mb-8 text-lg">Contact us for custom packages and group discounts</p>
            <button className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-10 py-4 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 transform hover:scale-105 group cursor-pointer">
              <span className="flex items-center gap-3">
                Book Now
                <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ✅ Special Packages Section */}
      <div ref={specialPackagesRef} className="relative bg-gradient-to-b from-emerald-950 via-purple-950 to-pink-950 py-20 px-4 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
        </div>

        {/* Floating Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <Star className="absolute top-20 right-1/4 w-8 h-8 text-yellow-400/30 animate-pulse" />
          <Heart className="absolute bottom-20 left-1/4 w-10 h-10 text-pink-400/30 animate-float" />
          <Sparkles className="absolute top-1/3 left-20 w-12 h-12 text-purple-400/20 animate-float-delay" />
        </div>

        <div className="relative container mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-purple-400"></div>
              <Sparkle className="w-6 h-6 text-purple-400" />
              <span className="text-purple-400 font-semibold tracking-wider">SPECIAL PACKAGES</span>
              <Sparkle className="w-6 h-6 text-purple-400" />
              <div className="w-12 h-px bg-gradient-to-r from-purple-400 to-transparent"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Exclusive <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Experiences</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg">
              Curated packages for special moments and team building
            </p>
          </div>

          {/* Special Packages Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Corporate Team Building Package */}
            <div className="special-card group relative">
              {/* Card Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 to-indigo-900/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              
              {/* Card Content */}
              <div className="relative bg-gradient-to-br from-blue-900/40 to-gray-900/40 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-blue-500/20 hover:border-blue-400/40 transition-all duration-500 hover:scale-[1.02] overflow-hidden">
                {/* Quote Banner */}
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-600/30 to-indigo-600/30 backdrop-blur-sm py-3 px-6 text-center">
                  <p className="text-white/90 italic text-sm">
                    "Alone we can do so little; together we can do so much." - Helen Keller
                  </p>
                </div>

                <div className="mt-12 mb-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl">
                      <Users className="w-10 h-10 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white">CORPORATE TEAM BUILDING PACKAGE</h3>
                      <p className="text-blue-300 text-sm mt-1">Great team bonding outing</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-200 leading-relaxed mb-8">
                    Indulge in our designed team building activities for a great team bonding outing. Perfect for corporate retreats, team building exercises, and group workshops.
                  </p>

                  {/* Inclusions */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="flex items-center gap-3 p-3 bg-blue-900/30 rounded-lg">
                      <Target className="w-5 h-5 text-blue-300" />
                      <span className="text-blue-200 text-sm">Team Activities</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-blue-900/30 rounded-lg">
                      <Wifi className="w-5 h-5 text-blue-300" />
                      <span className="text-blue-200 text-sm">Conference Facilities</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-blue-900/30 rounded-lg">
                      <Utensils className="w-5 h-5 text-blue-300" />
                      <span className="text-blue-200 text-sm">Catered Meals</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-blue-900/30 rounded-lg">
                      <Activity className="w-5 h-5 text-blue-300" />
                      <span className="text-blue-200 text-sm">Adventure Sports</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-center p-6 bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl border border-blue-500/30">
                    <div className="text-sm text-blue-300 mb-2">PRICE PER GROUP</div>
                    <div className="text-5xl font-bold text-white mb-2">₹ 15,000</div>
                    <div className="text-blue-200 text-sm">All inclusive package for up to 20 people</div>
                  </div>

                  {/* Action Button */}
                  <div className="mt-8 text-center">
                    <button className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 transform hover:scale-105 cursor-pointer">
                      Book Team Package
                    </button>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/10 rounded-full blur-xl"></div>
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl"></div>
              </div>
            </div>

            {/* Honeymoon/Anniversary Package */}
            <div className="special-card group relative">
              {/* Card Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-900/30 to-rose-900/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              
              {/* Card Content */}
              <div className="relative bg-gradient-to-br from-pink-900/40 to-gray-900/40 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-pink-500/20 hover:border-pink-400/40 transition-all duration-500 hover:scale-[1.02] overflow-hidden">
                {/* Romantic Banner */}
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-pink-600/30 to-rose-600/30 backdrop-blur-sm py-3 px-6 text-center">
                  <p className="text-white/90 text-sm">Romantic retreat for couples</p>
                </div>

                <div className="mt-12 mb-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-gradient-to-br from-pink-600 to-rose-700 rounded-xl">
                      <Heart className="w-10 h-10 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white">HONEYMOON / ANNIVERSARY PACKAGE</h3>
                      <p className="text-pink-300 text-sm mt-1">Memorable romantic experience</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-200 leading-relaxed mb-8">
                    Designed to offer a memorable experience. With luxury stay and complimentary inclusions, we guarantee a romantic retreat for the couples.
                  </p>

                  {/* Inclusions */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="flex items-center gap-3 p-3 bg-pink-900/30 rounded-lg">
                      <Bed className="w-5 h-5 text-pink-300" />
                      <span className="text-pink-200 text-sm">Luxury Suite</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-pink-900/30 rounded-lg">
                      <Wine className="w-5 h-5 text-pink-300" />
                      <span className="text-pink-200 text-sm">Champagne & Cake</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-pink-900/30 rounded-lg">
                      <Flower className="w-5 h-5 text-pink-300" />
                      <span className="text-pink-200 text-sm">Flower Decorations</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-pink-900/30 rounded-lg">
                      <Utensils className="w-5 h-5 text-pink-300" />
                      <span className="text-pink-200 text-sm">Candlelight Dinner</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-center p-6 bg-gradient-to-r from-pink-900/50 to-rose-900/50 rounded-xl border border-pink-500/30">
                    <div className="text-sm text-pink-300 mb-2">PRICE PER GROUP</div>
                    <div className="text-5xl font-bold text-white mb-2">₹ 16,000</div>
                    <div className="text-pink-200 text-sm">Perfect for couples celebrating special moments</div>
                  </div>

                  {/* Action Button */}
                  <div className="mt-8 text-center">
                    <button className="bg-gradient-to-r from-pink-500 to-rose-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-xl hover:shadow-pink-500/30 transition-all duration-300 transform hover:scale-105 cursor-pointer">
                      Book Romantic Getaway
                    </button>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-pink-500/10 rounded-full blur-xl"></div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-rose-500/10 rounded-full blur-xl"></div>
              </div>
            </div>
          </div>

          {/* Special Offers Note */}
          <div className="text-center mt-12">
            <p className="text-gray-300 text-lg">
              <span className="text-purple-400 font-semibold">Customization available:</span> Contact our experience curators to personalize these packages
            </p>
          </div>
        </div>
      </div>

      {/* Testimonial */}
      <Testimonial />

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes float-delay {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-5deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.5; box-shadow: 0 0 20px rgba(16, 185, 129, 0.3); }
          50% { opacity: 1; box-shadow: 0 0 40px rgba(16, 185, 129, 0.6); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float-delay {
          animation: float-delay 4s ease-in-out infinite 0.5s;
        }
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
      `}</style>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-gradient-to-r cursor-pointer from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 z-40 animate-pulse-glow"
        aria-label="Back to top"
      >
        <ChevronUp className="w-6 h-6" />
      </button>

      {/* Footer */}
      <div className="mt-20">
        <Footer />
      </div>
    </div>
  )
}