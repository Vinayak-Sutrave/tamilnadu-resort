import { useEffect, useRef } from "react"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"
import {
  Waves,
  Utensils,
  Wifi,
  Shirt,
  Music,
  Image,
  ChevronUp
} from "lucide-react"
import Footer from "../components/Footer"

// register ScrollTrigger once
gsap.registerPlugin(ScrollTrigger)

const amenities = [
  {
    title: "Swimming Pool",
    desc: "Grand pool with jacuzzis, kids pool, party pool and private cottage pools.",
    img: "/amenity_image1.jpg",
    icon: <Waves size={28} />
  },
  {
    title: "Room Service",
    desc: "Enjoy cocktails and delicious food delivered right to your cottage.",
    img: "/room_service.jpg",
    icon: <Utensils size={28} />
  },
  {
    title: "Wifi",
    desc: "Solar powered eco-friendly internet access across the resort.",
    img: "/wifi_image.jpg",
    icon: <Wifi size={28} />
  },
  {
    title: "Laundry",
    desc: "In-house professional laundry with water recycling system.",
    img: "/laundry.jpg",
    icon: <Shirt size={28} />
  },
  {
    title: "Mist Dance",
    desc: "Dance in a fog-filled floor with DJ music and vibrant lights.",
    img: "/mist_dance.jpg",
    icon: <Music size={28} />
  },
  {
    title: "Sports",
    desc: "Cricket, Football, Volleyball, Badminton, Table Tennis and more.",
    img: "/sports.jpg",
    // swapped Football -> Image icon (safe available export)
    icon: <Image size={28} />
  }
]

export default function Amenities() {
  const cardsRef = useRef([])

  useEffect(() => {
    if (!cardsRef.current) return

    // animate each card when it enters the viewport
    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          // animate each item individually as it scrolls into view
          trigger: ".amenity-card",
          start: "top 85%",
          // markers: true, // enable while debugging
        }
      }
    )
  }, [])

  return (
    <div className="min-h-screen bg-[#f7f3ec] py-20 px-6">
      <div className="text-center mb-20">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">Resort Amenities</h1>
        <div className="w-24 h-1 bg-gray-400 mx-auto rounded" />
      </div>

      <div className="max-w-6xl mx-auto space-y-20">
        {amenities.map((item, index) => (
          <div
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className={`amenity-card mb-30 flex flex-col md:flex-row items-center gap-12 bg-[#e8e1d5] rounded-2xl shadow-lg overflow-hidden ${
              index % 2 !== 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            <div className="md:w-1/2 w-full h-[350px]">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="md:w-1/2 w-full p-10 text-gray-800">
              <div className="flex items-center gap-4 mb-4 text-gray-700">
                {item.icon}
                <h2 className="text-3xl font-semibold">{item.title}</h2>
              </div>

              <p className="text-lg leading-relaxed text-gray-600">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-gradient-to-r cursor-pointer from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 z-40 animate-pulse-glow"
        aria-label="Back to top"
      >
        <ChevronUp className="w-6 h-6" />
      </button>

        {/* Footer */}
        <div className="mt-16">
            <Footer />
        </div>
        
    </div>
  )
}
