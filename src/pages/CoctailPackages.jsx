import React, { useEffect, useRef } from 'react';
import { 
  Music, 
  Clock, 
  Users, 
  Calendar, 
  Sparkles,
  ExternalLink,
  MapPin,
  CheckCircle2,
  Instagram,
  Facebook,
  Twitter,
  Camera,
  ChevronRight,
  Youtube
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Footer from '../components/Footer';

// Register GSAP ScrollTrigger
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const CoctailPackages = () => {
  const titleRef = useRef(null);
  const aboutRef = useRef(null);
  const galleryRef = useRef(null);
  const detailsRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    // GSAP Animations
    const ctx = gsap.context(() => {
      // Title animation
      gsap.from(titleRef.current, {
        duration: 1,
        y: -50,
        opacity: 0,
        ease: "power3.out",
        delay: 0.2
      });

      // About section animation
      gsap.from(aboutRef.current, {
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        },
        duration: 1,
        y: 30,
        opacity: 0,
        ease: "power2.out"
      });

      // Gallery section animation
      gsap.from(galleryRef.current, {
        scrollTrigger: {
          trigger: galleryRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        },
        duration: 1,
        x: -50,
        opacity: 0,
        ease: "power2.out",
        delay: 0.2
      });

      // Details card animation
      gsap.from(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        },
        duration: 1,
        x: 50,
        opacity: 0,
        ease: "power2.out",
        delay: 0.2
      });

      // Floating animation for highlights
      gsap.to(".float-animation", {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Sparkle animation
      gsap.to(".sparkle", {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: "none"
      });
    });

    return () => ctx.revert();
  }, []);

  // Gallery images placeholder (replace with actual images)
  const galleryImages = [
  { id: 1, src: "/cocktail_img1.jpg", alt: "Cocktail image 1" },
  { id: 2, src: "/cocktail_img2.jpg", alt: "Cocktail image 2" },
  { id: 3, src: "/cocktail_img3.jpg", alt: "Cocktail image 3" },
  { id: 4, src: "/cocktail_img4.jpg", alt: "Cocktail image 4" },
];


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white p-4 md:p-8">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-3/4 left-1/2 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Section */}
        <header className="text-center mb-12 md:mb-16 pt-8">
          <div ref={titleRef} className="inline-block">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-wider">
              COCKTAIL{' '}
              <span className="relative inline-block">
                PACKAGE
                <Sparkles className="sparkle absolute -top-2 -right-6 w-8 h-8 text-yellow-400" />
              </span>
            </h1>
            <div className="flex items-center justify-center gap-2 text-xl md:text-2xl text-yellow-300 font-semibold mb-4">
              <span>FREE LIFE</span>
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
              <span>SOCIALS/SWITS</span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Left Column - About & Gallery */}
          <div className="space-y-8 md:space-y-12">
            {/* About Section */}
            <section ref={aboutRef} className="glass-effect p-6 md:p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <Sparkles className="w-6 h-6 text-purple-300" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-wider">
                  ABOUT
                </h2>
              </div>
              
              <div className="space-y-6">
                <p className="text-lg md:text-xl leading-relaxed text-gray-200">
                  Relish Unlimited cocktails and BBQ for 90 min ending with dancing to the music played by our DJ under the mist!
                </p>
                
                <div className="flex items-center gap-4 text-yellow-300">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    <span className="font-semibold">Duration : 30m to 100m</span>
                  </div>
                </div>
                
                <button className="group relative overflow-hidden px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full font-semibold text-lg hover:from-purple-700 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105 float-animation">
                  <span className="relative z-10 flex items-center gap-2">
                    View Details
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </div>
            </section>

            {/* Gallery Section */}
            <section ref={galleryRef} className="glass-effect p-6 md:p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-cyan-500/20 rounded-lg">
                  <Camera className="w-6 h-6 text-cyan-300" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-wider">
                  GALLERY
                </h2>
              </div>
              
              <p className="text-lg md:text-xl leading-relaxed text-gray-200 mb-8">
                Relish Unlimited cocktails and BBQ for 90 min ending with dancing to the music played by our DJ under the mist!
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                {galleryImages.map((img) => (
                    <div
                    key={img.id}
                    className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-white/10 hover:border-purple-400/50 transition-all duration-300 transform hover:scale-105 cursor-pointer group"
                    >
                    <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        loading="lazy"
                    />
                    </div>
                ))}
                </div>

            </section>
          </div>

          {/* Right Column - Details & Booking */}
          <div className="space-y-8 md:space-y-12">
            {/* Details Section */}
            <section ref={detailsRef} className="glass-effect p-6 md:p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-pink-500/20 rounded-lg">
                  <MapPin className="w-6 h-6 text-pink-300" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-wider">
                  DE TAILS
                </h2>
              </div>
              
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-yellow-300 mb-4">
                  What's included
                </h3>
                
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <span className="text-lg">Unlimited cocktails for 90 minutes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <span className="text-lg">Premium BBQ selection</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <span className="text-lg">Live DJ performance with dance floor</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <span className="text-lg">Mist cooling system</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Booking Card */}
            <div ref={cardRef} className="glass-effect p-6 md:p-8 rounded-2xl border-2 border-yellow-500/30 relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/10 rounded-full translate-y-12 -translate-x-8"></div>
              
              <div className="relative z-10">
                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="w-6 h-6 text-cyan-400" />
                    <span className="text-lg">Minimum group size : 50 (Adults only)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-6 h-6 text-pink-400" />
                    <span className="text-lg">We serve liquor to 21 years and above only</span>
                  </div>
                </div>
                
                <div className="text-center mb-8">
                  <div className="text-sm text-gray-300 mb-2">Starting from</div>
                  <div className="text-5xl md:text-6xl font-bold text-yellow-400 mb-2">
                    Rs. 1,750
                    <span className="text-lg text-gray-300 ml-2">/ Person</span>
                  </div>
                  <div className="text-sm text-gray-400">All inclusive price</div>
                </div>
                
                <button className="group w-full py-4 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl font-bold text-xl hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-yellow-500/25 float-animation">
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    <Calendar className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                    BOOK YOUR GETAWAY
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
                </button>
                
                <div className="text-center mt-6 text-sm text-gray-400">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Limited slots available
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="glass-effect p-6 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 text-center">SOCIALS/SWITS</h3>
              <div className="flex justify-center gap-6">
                <a href="https://www.instagram.com/chilipiliresort?utm_source=qr&igsh=MWM2Y2E3cGZyaDY3aQ==" target='_blank' className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-110">
                  <Instagram className="w-6 h-6 text-pink-400" />
                </a>
                <a href="https://youtube.com/@chilipiliresort?si=CjUYwsPB6QDHvuR2" target='_blank' className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-110">
                  <Youtube className="w-6 h-6 text-blue-400" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Back to Top Button */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="fixed bottom-8 right-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 z-40"
            >
            <ChevronRight className="w-6 h-6 -rotate-90" />
            </button>

        {/* Footer */}
        <div className='mt-16'>
            <Footer />
        </div>

      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .glass-effect {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        .float-animation {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default CoctailPackages;