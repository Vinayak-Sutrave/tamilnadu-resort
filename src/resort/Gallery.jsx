import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import Footer from '../components/Footer';
import { ChevronUp } from 'lucide-react';

const Gallery = () => {
  // Update these paths based on where your images are located
  const galleryImageUrl = '/gallery_hero.jpg'; 
  
  // If images are in public folder, use this path structure
  const galleryImages = [
    { id: 1, src: '/image1.jpg', category: 'resort' },
    { id: 2, src: '/image2.jpg', category: 'dayout' },
    { id: 3, src: '/image3.jpg', category: 'accomodation' },
    { id: 4, src: '/image4.jpg', category: 'camping' },
    { id: 5, src: '/image5.jpg', category: 'resort' },
    { id: 6, src: '/image6.jpg', category: 'dayout' },
    { id: 7, src: '/image7.jpg', category: 'accomodation' },
    { id: 8, src: '/image8.jpg', category: 'camping' },
    { id: 9, src: '/image9.jpg', category: 'camping' },
    { id: 10, src: '/image10.jpg', category: 'camping' },
    { id: 11, src: '/image11.jpg', category: 'camping' },
    { id: 12, src: '/image12.jpg', category: 'camping' },
    { id: 13, src: '/image13.jpg', category: 'camping' },
    { id: 14, src: '/image14.jpg', category: 'camping' },
    { id: 15, src: '/image15.jpg', category: 'camping' },
    { id: 16, src: '/image16.jpg', category: 'camping' },
    { id: 17, src: '/image17.jpg', category: 'camping' },
    { id: 18, src: '/image18.jpg', category: 'camping' },
  ];

  const titleRef = useRef(null);
  const lineRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('ALL');

  // Filter images based on selected category
  const filteredImages = activeCategory === 'ALL' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory.toLowerCase().replace(' ', ''));

  useEffect(() => {
    // Animate title
    gsap.fromTo(
      titleRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, delay: 0.5, ease: 'power3.out' }
    );

    // Animate line
    gsap.fromTo(
      lineRef.current,
      { scaleX: 0, opacity: 0 },
      { scaleX: 1, opacity: 0.8, duration: 1, delay: 1, ease: 'power3.out' }
    );

    // Animate gallery images
    gsap.fromTo(
      '.gallery-item',
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        delay: 1.5,
        ease: 'power2.out'
      }
    );
  }, []);

  // Handle image error - show placeholder if image doesn't load
  const handleImageError = (e) => {
    e.target.onerror = null; // Prevent infinite loop
    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDYwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjYwMCIgaGVpZ2h0PSI0MDAiIGZpbGw9IiMyMDIxMjMiLz48dGV4dCB4PSIyMDAiIHk9IjIwMCIgZmlsbD0id2hpdGUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCI+R2FsbGVyeSBJbWFnZTwvdGV4dD48L3N2Zz4=';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b rounded-lg from-gray-900 to-gray-800">
      {/* Hero Section with Title */}
      <div className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden">
        {/* Background Image - Fixed with error handling */}
        <img
          src={galleryImageUrl}
          alt="Gallery hero"
          className="w-full h-full object-cover opacity-50"
          loading="eager"
          onError={handleImageError}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20"></div>

        {/* Center Title */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <h1 
              ref={titleRef}
              className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white 
                       tracking-wider mb-4 sm:mb-6 drop-shadow-2xl"
            >
              GALLERY
            </h1>
            <div 
              ref={lineRef}
              className="w-40 sm:w-48 md:w-56 lg:w-64 h-1 sm:h-1.5 md:h-2 bg-gradient-to-r from-transparent via-yellow-300 to-transparent 
                       mx-auto rounded-full opacity-80 shadow-lg transform origin-center"
            ></div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="text-white text-center">
            <div className="text-xs xs:text-sm mb-1 sm:mb-2">Scroll to view gallery</div>
            <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white rounded-full mx-auto">
              <div className="w-0.5 sm:w-1 h-2 sm:h-3 bg-white rounded-full mx-auto mt-1 sm:mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Grid Section */}
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 py-8 sm:py-12 md:py-16 lg:py-20 xl:py-24">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 xs:gap-3 sm:gap-4 mb-8 sm:mb-10 md:mb-12">
          {['ALL', 'RESORT', 'DAY OUT', 'ACCOMODATION', 'CAMPING'].map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(category)}
              className={`px-3 xs:px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full border text-xs xs:text-sm sm:text-base transition-all duration-300 transform hover:scale-105 active:scale-95
                ${activeCategory === category 
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-yellow-500 shadow-lg' 
                  : 'bg-gradient-to-r from-gray-800 to-gray-900 text-white border-gray-700 hover:border-yellow-400 hover:text-yellow-300'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="gallery-item relative group overflow-hidden rounded-lg sm:rounded-xl md:rounded-2xl shadow-lg hover:shadow-2xl 
                       transform hover:-translate-y-1 sm:hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-square overflow-hidden">
                {/* Actual Image with error handling */}
                <img
                  src={image.src}
                  alt={`Gallery ${image.id} - ${image.category}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={handleImageError}
                  loading="lazy"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent 
                              to-transparent opacity-0 group-hover:opacity-100 transition-opacity 
                              duration-300 flex items-end">
                  <div className="p-2 sm:p-3 md:p-4 w-full">
                    <div className="text-white font-semibold text-sm sm:text-base md:text-lg">
                      {image.category.toUpperCase()}
                    </div>
                    <div className="text-gray-300 text-xs sm:text-sm">
                      Beautiful view of our resort
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button - Only show if you have more images */}
        {filteredImages.length > 8 && (
          <div className="text-center mt-8 sm:mt-10 md:mt-12">
            <button className="px-6 sm:px-8 py-2.5 sm:py-3 md:py-3.5 bg-gradient-to-r from-yellow-500 to-orange-500 
                            text-white font-bold rounded-full shadow-lg hover:shadow-xl 
                            transform hover:scale-105 active:scale-95 transition-all cursor-pointer duration-300 text-sm sm:text-base">
              LOAD MORE IMAGES
            </button>
          </div>
        )}
      </div>

      {/* Floating Particles - Reduced number on mobile */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(window.innerWidth < 640 ? 10 : 20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 sm:w-1 sm:h-1 bg-yellow-300 rounded-full opacity-30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          ></div>
        ))}
      </div>

      {/* Back to Top Button - Smaller on mobile */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 bg-gradient-to-r cursor-pointer from-blue-600 to-purple-600 text-white p-3 sm:p-4 rounded-full shadow-xl hover:shadow-2xl transform hover:scale-110 active:scale-95 transition-all duration-300 z-40 animate-pulse-glow"
        aria-label="Back to top"
      >
        <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
      </button>

      {/* Footer */}
      <div className='mt-8 sm:mt-12 md:mt-16'>
        <Footer />
      </div>
      
      {/* Add custom CSS for float animation if not already in global CSS */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.5); }
          50% { box-shadow: 0 0 40px rgba(99, 102, 241, 0.8); }
        }
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        
        /* Improved touch targets */
        @media (max-width: 640px) {
          button {
            min-height: 44px;
            min-width: 44px;
          }
        }
      `}</style>
    </div>
  );
};

export default Gallery;