import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Star, Quote, ChevronLeft, ChevronRight, User, Calendar, Sparkles, Heart, ChevronUp } from 'lucide-react';
import Footer from '../components/Footer';

const Reviews = () => {

  const [currentIndex, setCurrentIndex] = useState(0)


  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const cardsRef = useRef([]);
  const starsRef = useRef([]);

  const reviews = [
    {
      id: 1,
      name: "Rajesh Kumar",
      rating: 5,
      date: "2 weeks ago",
      review: "Absolutely breathtaking resort! The hospitality was exceptional. The rooms were clean, spacious, and had a beautiful view of the lake. Will definitely visit again!",
      avatarColor: "bg-blue-500"
    },
    {
      id: 2,
      name: "Priya Sharma",
      rating: 5,
      date: "1 month ago",
      review: "Perfect weekend getaway! The food at Chilli Pilli restaurant was delicious. Special mention to the staff - very courteous and helpful. Highly recommended!",
      avatarColor: "bg-pink-500"
    },
    {
      id: 3,
      name: "Amit Patel",
      rating: 4,
      date: "3 weeks ago",
      review: "Great experience overall. The swimming pool was clean and well-maintained. Only suggestion would be to add more activities for kids. Will come back soon!",
      avatarColor: "bg-green-500"
    },
    {
      id: 4,
      name: "Sunita Reddy",
      rating: 5,
      date: "2 months ago",
      review: "The camping experience was amazing! Waking up to bird sounds was magical. Facilities were top-notch. A must-visit for nature lovers!",
      avatarColor: "bg-purple-500"
    },
    {
      id: 5,
      name: "Vikram Singh",
      rating: 5,
      date: "1 week ago",
      review: "Best resort near Bangalore! The day out package is totally worth it. Food, activities, ambiance - everything was perfect. 5 stars!",
      avatarColor: "bg-amber-500"
    },
    {
      id: 6,
      name: "Anjali Mehta",
      rating: 4,
      date: "3 months ago",
      review: "Loved the lakeside cafe. The view during sunset is mesmerizing. Rooms were comfortable and clean. Minor issue with wifi, but overall great experience.",
      avatarColor: "bg-red-500"
    }
  ];

  useEffect(() => {
    // Background fade in
    gsap.fromTo('.background-overlay',
      { opacity: 0 },
      { opacity: 1, duration: 1.5, ease: "power2.out" }
    );

    // Title animation
    gsap.fromTo(titleRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "back.out(1.7)", delay: 0.5 }
    );

    // Subtitle animation
    gsap.fromTo(subtitleRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", delay: 0.8 }
    );

    // Stars animation
    gsap.fromTo(starsRef.current,
      { scale: 0, rotation: -180 },
      {
        scale: 1,
        rotation: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)",
        delay: 1
      }
    );

    // Cards animation
    gsap.fromTo(cardsRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        delay: 1.2
      }
    );

    // Floating animation for decorative elements
    gsap.to('.float-element', {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Sparkle animation
    gsap.to('.sparkle', {
      rotation: 360,
      duration: 8,
      repeat: -1,
      ease: "none"
    });

  }, []);

  const handlePrev = () => {
  setCurrentIndex((prev) => Math.max(prev - 1, 0))
}

const handleNext = () => {
  setCurrentIndex((prev) =>
    Math.min(prev + 1, Math.ceil(reviews.length / 2) - 1)
  )
}

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, index) => (
      <Star
        key={index}
        ref={el => starsRef.current[index] = el}
        className={`w-5 h-5 ${
          index < rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-600 text-gray-600'
        }`}
      />
    ));
  };

  return (
    <div className="relative min-h-screen overflow-hidden rounded-lg">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        />
        <div className="background-overlay absolute inset-0 bg-gradient-to-br from-black/70 via-purple-900/50 to-black/80 backdrop-blur-sm"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen px-4 py-12 md:py-20">
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 pointer-events-none">
          <Sparkles className="w-16 h-16 text-purple-400/40 sparkle" />
        </div>
        <div className="absolute bottom-10 right-10 pointer-events-none">
          <Sparkles className="w-16 h-16 text-purple-400/40 sparkle" />
        </div>

        {/* Floating hearts */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute float-element pointer-events-none"
            style={{
              left: `${10 + i * 10}%`,
              top: `${20 + Math.random() * 60}%`,
              animationDelay: `${i * 0.5}s`
            }}
          >
            <Heart className={`w-6 h-6 ${
              i % 3 === 0 ? 'text-pink-400/30' : 
              i % 3 === 1 ? 'text-purple-400/30' : 'text-yellow-400/30'
            }`} />
          </div>
        ))}

        {/* Header Section */}
        <div className="text-center mb-12 md:mb-20">
          <div className="inline-block relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/20 to-pink-600/20 blur-2xl rounded-full"></div>
            <h1 
              ref={titleRef}
              className="text-5xl md:text-8xl lg:text-9xl font-bold tracking-wider relative"
            >
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 bg-clip-text text-transparent">
                CHILLI PILLI RESORT
              </span>
            </h1>
          </div>
          
          <div className="mt-6 md:mt-10">
            <div className="h-1 w-48 md:w-96 bg-gradient-to-r from-transparent via-purple-400 to-transparent rounded-full mx-auto"></div>
            
            <h2 
              ref={subtitleRef}
              className="text-3xl md:text-5xl font-bold text-white mt-8 mb-4 tracking-wider"
            >
              <span className="bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                GUEST REVIEWS
              </span>
            </h2>
            
            <div className="flex items-center justify-center gap-2 mt-4">
              <Quote className="w-8 h-8 text-purple-400 rotate-180" />
              <p className="text-lg md:text-xl text-purple-200/80 italic max-w-2xl mx-auto">
                Discover what our guests are saying about their unforgettable experiences
              </p>
              <Quote className="w-8 h-8 text-purple-400" />
            </div>
          </div>

          {/* Rating Summary */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-white">4.8</div>
              <div className="flex justify-center mt-2">
                {renderStars(5)}
              </div>
              <p className="text-purple-200/70 mt-2">Overall Rating</p>
            </div>
            
            <div className="h-12 w-px bg-purple-400/30 hidden md:block"></div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-white">98%</div>
              <p className="text-purple-200/70 mt-2">Would Recommend</p>
            </div>
            
            <div className="h-12 w-px bg-purple-400/30 hidden md:block"></div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-white">500+</div>
              <p className="text-purple-200/70 mt-2">Reviews</p>
            </div>
          </div>
        </div>

        {/* Reviews Carousel */}
        <div className="max-w-6xl mx-auto">
          <div className="relative overflow-hidden px-4">
            <div className="flex transition-transform duration-500">
              {/* Reviews Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full h-full">
                {reviews.map((review, index) => (
                  <div
                    key={review.id}
                    ref={el => cardsRef.current[index] = el}
                    className="review-card group"
                  >
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-purple-400/50 transition-all duration-300 hover:transform hover:scale-[1.02] h-full">
                      
                      {/* Review Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`${review.avatarColor} w-12 h-12 rounded-full flex items-center justify-center`}>
                            <User className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-white">{review.name}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <div className="flex">
                                {renderStars(review.rating)}
                              </div>
                              <span className="text-sm text-purple-200/70">•</span>
                              <div className="flex items-center gap-1 text-sm text-purple-200/70">
                                <Calendar className="w-3 h-3" />
                                {review.date}
                              </div>
                            </div>
                          </div>
                        </div>
                        <Quote className="w-8 h-8 text-purple-400/50 group-hover:text-purple-400 transition-colors" />
                      </div>

                      {/* Review Text */}
                      <p className="text-white/90 leading-relaxed mb-6">
                        "{review.review}"
                      </p>

                      {/* Verified Badge */}
                      <div className="flex items-center gap-2 text-sm text-green-400 bg-green-900/20 px-3 py-1 rounded-full w-fit">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        Verified Stay
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Carousel Navigation - Only visible on mobile */}
            <div className="md:hidden flex justify-center items-center gap-4 mt-8">
  <button
    onClick={handlePrev}
    className="p-3 rounded-full bg-purple-600/50 hover:bg-purple-600 transition-colors"
    disabled={currentIndex === 0}
  >
    <ChevronLeft className="w-6 h-6 text-white" />
  </button>

  <div className="flex gap-2">
    {[...Array(Math.ceil(reviews.length / 2))].map((_, i) => (
      <button
        key={i}
        onClick={() => setCurrentIndex(i)}
        className={`w-3 h-3 rounded-full transition-all ${
          currentIndex === i
            ? "bg-purple-400 w-6"
            : "bg-purple-400/30"
        }`}
      />
    ))}
  </div>

  <button
    onClick={handleNext}
    className="p-3 rounded-full bg-purple-600/50 hover:bg-purple-600 transition-colors"
    disabled={currentIndex === Math.ceil(reviews.length / 2) - 1}
  >
    <ChevronRight className="w-6 h-6 text-white" />
  </button>
</div>

          </div>

          {/* Add Your Review Button */}
          <div className="text-center mt-12">
            <button className="px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full text-lg hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 group flex items-center gap-3 mx-auto">
              <Star className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Share Your Experience
              <Star className="w-5 h-5 group-hover:-rotate-12 transition-transform" />
            </button>
            <p className="text-purple-200/60 mt-4">
              Your feedback helps us improve and serve you better
            </p>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-16 pt-8 border-t border-purple-400/20 max-w-4xl mx-auto">
          <div className="text-center">
            <p className="text-purple-200/70 text-lg">
              "We cherish every review and continuously strive to make your stay at Chilli Pilli Resort truly magical."
            </p>
            <div className="flex items-center justify-center gap-3 mt-4">
              <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />
              <span className="text-white/80">Chilli Pilli Resort Team</span>
              <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-[1px] h-[1px] bg-purple-400/20 rounded-full animate-pulse float-element"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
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
      <div className='mt-10'>
          <Footer />
      </div>

    </div>
  )
}

export default Reviews