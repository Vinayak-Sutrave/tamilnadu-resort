import React, { useRef, useState, useEffect } from 'react';
import { 
  Home, 
  Trees, 
  Bath, 
  Shield, 
  Calendar, 
  AlertCircle, 
  CheckCircle, 
  UserCheck, 
  Wine, 
  Gamepad2,
  Droplet,
  Target,
  Zap,
  Gift,
  Star,
  Filter,
  ChevronRight,
  Sparkles,
  Thermometer,
  Mountain,
  Castle,
  Tent,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';

// Register GSAP plugins only on client side
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const Accommodation = () => {
  const [selectedType, setSelectedType] = useState('all');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const scaleIn = {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { duration: 0.4 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  // Enhanced Accommodation Data
  const accommodations = [
    {
      id: 1,
      name: 'LUXURY HERITAGE COTTAGE',
      price: '18,490',
      icon: Castle,
      type: 'luxury',
      rating: 4.9,
      description: 'Experience royal heritage with modern luxury',
      features: ['Hot Tub', 'Private Garden', 'King Bed', 'Fireplace'],
      bgColor: 'from-purple-600 to-pink-600',
      details: {
        checkIn: '12:30pm',
        checkOut: '11am',
        occupancy: '2 Adults',
        adventureCoupons: '12 / Per Adult',
        specialFeatures: 'Private heated pool and Hot Tub'
      }
    },
    {
      id: 2,
      name: 'DELUXE HOT TUB',
      price: '9,990',
      icon: Bath,
      type: 'deluxe',
      rating: 4.7,
      description: 'Relax in your private hot tub under the stars',
      features: ['Hot Tub', 'Mountain View', 'Jacuzzi', 'Balcony'],
      bgColor: 'from-blue-500 to-cyan-500',
      details: {
        checkIn: '1:00pm',
        checkOut: '11:00am',
        occupancy: '2 Adults + 1 Child',
        adventureCoupons: '8 / Per Adult',
        specialFeatures: 'Private hot tub, Mountain view'
      }
    },
    {
      id: 3,
      name: 'PREMIUM HOT TUB',
      price: '10,490',
      icon: Thermometer,
      type: 'premium',
      rating: 4.8,
      description: 'Premium hot tub experience with luxury amenities',
      features: ['Hot Tub', 'Sauna', 'Mini Bar', 'Room Service'],
      bgColor: 'from-green-500 to-emerald-500',
      details: {
        checkIn: '12:30pm',
        checkOut: '11am',
        occupancy: '2 Adults',
        adventureCoupons: '10 / Per Adult',
        specialFeatures: 'Sauna, Mini Bar, Premium Amenities'
      }
    },
    {
      id: 4,
      name: 'PRIVATE POOL COTTAGE',
      price: '10,490',
      icon: Droplet,
      type: 'premium',
      rating: 4.9,
      description: 'Your own private pool in a serene cottage',
      features: ['Private Pool', 'Sun Deck', 'BBQ Area', 'Garden'],
      bgColor: 'from-cyan-500 to-blue-500',
      details: {
        checkIn: '12:30pm',
        checkOut: '11am',
        occupancy: '2 Adults',
        adventureCoupons: '12 / Per Adult',
        specialFeatures: 'Private pool, Sun deck, BBQ area'
      }
    },
    {
      id: 5,
      name: 'WOODEN LOG COTTAGE',
      price: '7,490',
      icon: Trees,
      type: 'standard',
      rating: 4.5,
      description: 'Rustic wooden cottage in the heart of nature',
      features: ['Wooden Interior', 'Fireplace', 'Nature View', 'Cozy'],
      bgColor: 'from-amber-700 to-yellow-600',
      details: {
        checkIn: '12:00pm',
        checkOut: '10:00am',
        occupancy: '2 Adults',
        adventureCoupons: '6 / Per Adult',
        specialFeatures: 'Wooden interior, Fireplace'
      }
    },
    {
      id: 6,
      name: 'DELUXE COTTAGE',
      price: '6,990',
      icon: Home,
      type: 'deluxe',
      rating: 4.6,
      description: 'Comfortable deluxe accommodation for couples',
      features: ['AC', 'TV', 'Mini Fridge', 'Private Bath'],
      bgColor: 'from-blue-600 to-indigo-600',
      details: {
        checkIn: '1:00pm',
        checkOut: '11:00am',
        occupancy: '2 Adults',
        adventureCoupons: '8 / Per Adult',
        specialFeatures: 'AC, Mini Fridge, Private Bath'
      }
    },
    {
      id: 7,
      name: 'WOODEN HUT',
      price: '6,990',
      icon: Tent,
      type: 'standard',
      rating: 4.3,
      description: 'Traditional wooden hut experience',
      features: ['Traditional', 'Nature Sounds', 'Campfire', 'Basic Amenities'],
      bgColor: 'from-brown-600 to-amber-700',
      details: {
        checkIn: '2:00pm',
        checkOut: '10:00am',
        occupancy: '2 Adults',
        adventureCoupons: '4 / Per Adult',
        specialFeatures: 'Campfire, Nature sounds'
      }
    },
    {
      id: 8,
      name: 'PREMIUM BAMBOO COTTAGE',
      price: '7,490',
      icon: Mountain,
      type: 'premium',
      rating: 4.7,
      description: 'Eco-friendly bamboo cottage with luxury',
      features: ['Eco-Friendly', 'Bamboo Design', 'Yoga Deck', 'Organic'],
      bgColor: 'from-green-600 to-teal-500',
      details: {
        checkIn: '12:30pm',
        checkOut: '11am',
        occupancy: '2 Adults',
        adventureCoupons: '10 / Per Adult',
        specialFeatures: 'Eco-friendly, Bamboo design, Yoga deck'
      }
    },
    {
      id: 9,
      name: 'ROYAL COTTAGE',
      price: '13,980',
      icon: Castle,
      type: 'luxury',
      rating: 4.9,
      description: 'Royal treatment with exquisite interiors',
      features: ['Butler Service', 'Private Chef', 'Pool', 'Spa'],
      bgColor: 'from-purple-700 to-pink-700',
      details: {
        checkIn: '12:30pm',
        checkOut: '11am',
        occupancy: '4 Adults',
        adventureCoupons: '15 / Per Adult',
        specialFeatures: 'Butler service, Private chef, Spa'
      }
    },
    {
      id: 10,
      name: 'STILT COTTAGE',
      price: '6,490',
      icon: Home,
      type: 'standard',
      rating: 4.4,
      description: 'Unique stilt cottage over water',
      features: ['Over Water', 'Fishing Deck', 'Lake View', 'Romantic'],
      bgColor: 'from-blue-400 to-cyan-400',
      details: {
        checkIn: '1:00pm',
        checkOut: '10:00am',
        occupancy: '2 Adults',
        adventureCoupons: '6 / Per Adult',
        specialFeatures: 'Over water, Fishing deck, Lake view'
      }
    },
    {
      id: 11,
      name: 'HERITAGE FAMILY COTTAGE',
      price: '33,960',
      icon: Home,
      type: 'luxury',
      rating: 5.0,
      description: 'Spacious heritage cottage for families',
      features: ['4 Bedrooms', 'Private Pool', 'Game Room', 'Garden', 'Chef'],
      bgColor: 'from-red-600 to-orange-600',
      details: {
        checkIn: '12:30pm',
        checkOut: '11am',
        occupancy: '8 Adults',
        adventureCoupons: '20 / Per Adult',
        specialFeatures: '4 Bedrooms, Private pool, Game room, Chef'
      }
    }
  ];

  // Cancellation Policies
  const cancellationPolicies = [
    {
      title: '10 Days Prior',
      description: '100% refund',
      icon: CheckCircle,
      color: 'text-green-500',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    {
      title: '48 Hours Prior',
      description: '25% deduction',
      icon: AlertCircle,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200'
    },
    {
      title: '< 48 Hours',
      description: 'No refund',
      icon: Shield,
      color: 'text-red-500',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200'
    }
  ];

  // Terms & Conditions
  const terms = [
    { icon: UserCheck, text: 'Valid ID required, Age 21+ for booking & stay' },
    { icon: AlertCircle, text: 'Not recommended for children below 12, elderly, infants, or sick people' },
    { icon: Shield, text: 'Declaration form required before check-in' },
    { icon: Wine, text: 'Outside beverages & eatables prohibited' },
    { icon: Droplet, text: 'Swimming pools, Mist Dance, Indoor & Outdoor Games available' },
    { icon: Shield, text: 'Nylon/Polyester swimming costume mandatory' },
    { icon: Gamepad2, text: 'MC/PA system & Team Building available at additional cost' },
    { icon: Wine, text: 'Liquor served only to 21+ years' },
    { icon: Target, text: 'Adventure activities require coupons (1-3 coupons per activity)' },
    { icon: Zap, text: 'Paintball: ₹5350/person (30 bullets)' }
  ];

  // Filter accommodations
  const filteredAccommodations = selectedType === 'all' 
    ? accommodations 
    : accommodations.filter(acc => acc.type === selectedType);

  // Function to handle Book Now button click
  const handleBookNow = (accommodation) => {
    navigate('/accomodation-details', { 
      state: { 
        accommodation,
        action: 'book'
      }
    });
  };

  // GSAP Animations
  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      // Only run complex animations on desktop
      if (window.innerWidth > 768) {
        // Floating elements animation
        gsap.to('.floating-element', {
          y: -10,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.2
        });

        // Background elements animation
        gsap.to('.bg-floating', {
          y: 20,
          duration: 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.3
        });

        // Stagger animation for accommodation cards on scroll
        gsap.from('.accommodation-card', {
          scrollTrigger: {
            trigger: '.accommodation-grid',
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          },
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out"
        });

        // Section entrance animations
        gsap.utils.toArray('.animate-section').forEach((section) => {
          gsap.from(section, {
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            },
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power2.out"
          });
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 font-sans overflow-hidden relative">
      
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl bg-floating"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-200/20 rounded-full blur-3xl bg-floating"></div>
        <div className="absolute top-1/3 right-1/3 w-48 h-48 bg-pink-200/10 rounded-full blur-3xl bg-floating"></div>
      </div>

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white/80 backdrop-blur-lg shadow-xl sticky top-0 z-50 border-b border-blue-100"
      >
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col items-center">
            <motion.h1 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, type: "spring" }}
              className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-center"
            >
              Premium Accommodations
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-gray-600 text-center mt-3 flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-yellow-500 floating-element" />
              Experience luxury and comfort in nature's lap
              <Sparkles className="w-5 h-5 text-yellow-500 floating-element" />
            </motion.p>
          </div>
        </div>
      </motion.header>

      {/* Mobile Filter Toggle */}
      <div className="lg:hidden container mx-auto px-4 py-4">
        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.02 }}
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="w-full bg-white border border-blue-200 rounded-xl p-4 shadow-lg flex items-center justify-between transition-all"
        >
          <div className="flex items-center gap-3">
            <Filter className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-gray-700">Filter Accommodations</span>
          </div>
          <motion.div
            animate={{ rotate: isFilterOpen ? 90 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronRight className="w-5 h-5 text-blue-600" />
          </motion.div>
        </motion.button>
      </div>

      {/* Filter Buttons */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden container mx-auto px-4"
          >
            <div className="flex flex-wrap justify-center gap-3 mb-6 p-4 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg">
              {[
                { type: 'all', label: 'All Types', color: 'from-blue-500 to-cyan-500' },
                { type: 'luxury', label: 'Luxury', color: 'from-purple-500 to-pink-500' },
                { type: 'deluxe', label: 'Deluxe', color: 'from-blue-600 to-indigo-600' },
                { type: 'premium', label: 'Premium', color: 'from-green-500 to-emerald-500' },
                { type: 'standard', label: 'Standard', color: 'from-amber-500 to-orange-500' }
              ].map(({ type, label, color }, index) => (
                <motion.button
                  key={type}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSelectedType(type);
                    setIsFilterOpen(false);
                  }}
                  className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                    selectedType === type
                      ? `bg-gradient-to-r ${color} text-white shadow-lg`
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="hidden lg:block container mx-auto px-4 py-6">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          {[
            { type: 'all', label: 'All Types', color: 'from-blue-500 to-cyan-500' },
            { type: 'luxury', label: 'Luxury', color: 'from-purple-500 to-pink-500' },
            { type: 'deluxe', label: 'Deluxe', color: 'from-blue-600 to-indigo-600' },
            { type: 'premium', label: 'Premium', color: 'from-green-500 to-emerald-500' },
            { type: 'standard', label: 'Standard', color: 'from-amber-500 to-orange-500' }
          ].map(({ type, label, color }) => (
            <motion.button
              key={type}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedType(type)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                selectedType === type
                  ? `bg-gradient-to-r ${color} text-white shadow-xl scale-105`
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 shadow-lg hover:shadow-xl'
              }`}
            >
              {label}
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Results Count */}
      <motion.div 
        {...fadeInUp}
        className="container mx-auto px-4 mb-6"
      >
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg max-w-md mx-auto lg:mx-0 animate-section">
          <p className="text-center lg:text-left text-gray-700">
            Showing <span className="font-bold text-blue-600">{filteredAccommodations.length}</span> accommodations
            {selectedType !== 'all' && (
              <span> in <span className="font-bold text-purple-600 capitalize">{selectedType}</span> category</span>
            )}
          </p>
        </div>
      </motion.div>

      {/* Accommodations Grid */}
      <section className="container mx-auto px-4 py-8 relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 accommodation-grid"
        >
          {filteredAccommodations.map((acc, index) => {
            const Icon = acc.icon;
            return (
              <motion.div
                key={acc.id}
                custom={index}
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: (i) => ({
                    opacity: 1,
                    y: 0,
                    transition: {
                      delay: i * 0.1,
                      type: "spring",
                      stiffness: 100
                    }
                  })
                }}
                initial="hidden"
                animate="visible"
                whileHover={{ 
                  y: -10,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className="group relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 accommodation-card"
              >
                {/* Card Header */}
                <div className={`bg-gradient-to-r ${acc.bgColor} p-8 relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -translate-y-16 translate-x-16"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full translate-y-12 -translate-x-12"></div>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <motion.div 
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm"
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </motion.div>
                      <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                        <span className="text-white font-bold">{acc.rating}</span>
                      </div>
                    </div>
                    <motion.h3 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-2xl font-bold text-white mb-2"
                    >
                      {acc.name}
                    </motion.h3>
                    <p className="text-white/90 text-sm">{acc.description}</p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-8">
                  {/* Price */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mb-8"
                  >
                    <div className="text-4xl font-bold text-gray-800">₹{acc.price}<span className="text-lg text-gray-500">*</span></div>
                    <div className="text-gray-500">per night (excl. taxes)</div>
                  </motion.div>

                  {/* Features */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mb-8"
                  >
                    <div className="text-sm text-gray-500 mb-3">Features:</div>
                    <div className="flex flex-wrap gap-2">
                      {acc.features.map((feature, idx) => (
                        <motion.span
                          key={idx}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.1 * idx }}
                          whileHover={{ scale: 1.1 }}
                          className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full text-sm font-medium"
                        >
                          {feature}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Book Now Button */}
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleBookNow()}
                    className="w-full bg-gradient-to-r cursor-pointer from-green-500 to-emerald-600 text-white font-bold py-4 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl mb-4"
                  >
                    Book Now
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Offers Section */}
      <motion.section
        {...fadeInUp}
        className="relative py-16 overflow-hidden animate-section"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 opacity-90"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-10 max-w-4xl mx-auto border border-white/20">
            <div className="flex items-center gap-4 mb-8">
              <motion.div
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl"
              >
                <Gift className="w-8 h-8 md:w-10 md:h-10 text-white" />
              </motion.div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Special Offers</h2>
            </div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-r from-yellow-50 via-orange-50 to-yellow-50 rounded-2xl p-6 md:p-8 mb-6 border-2 border-yellow-200 shadow-lg"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-800">Weekday Discount</h3>
              </div>
              <p className="text-gray-700 text-base md:text-lg">
                Book <span className="font-bold text-orange-600">4 days prior</span> to check-in to avail{' '}
                <span className="font-bold text-green-600">10% discount</span> on weekdays (Monday - Thursday).
              </p>
            </motion.div>
            <div className="text-center text-gray-500 text-sm md:text-base">
              *Terms and conditions apply. Offer valid on select accommodations.
            </div>
          </div>
        </div>
      </motion.section>

      {/* Cancellation Policy */}
      <motion.section 
        {...fadeInUp}
        className="container mx-auto px-4 py-16 animate-section"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Cancellation & Refund Policy
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Flexible cancellation policy for your peace of mind</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
          {cancellationPolicies.map((policy, index) => {
            const Icon = policy.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className={`${policy.bgColor} rounded-3xl shadow-xl p-6 md:p-8 border-2 ${policy.borderColor} transition-all duration-300`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`p-4 ${policy.bgColor} rounded-2xl border ${policy.borderColor}`}
                  >
                    <Icon className={`w-8 h-8 ${policy.color}`} />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-800">{policy.title}</h3>
                </div>
                <p className="text-2xl font-bold text-gray-800 mb-4">{policy.description}</p>
                <div className="text-gray-600">
                  {index === 0 && 'Cancellation before 10 days of check-in'}
                  {index === 1 && 'Cancellation 48 hours before check-in'}
                  {index === 2 && 'Last minute cancellations'}
                </div>
              </motion.div>
            );
          })}
        </div>
        
        {/* Additional Policy Info */}
        <motion.div 
          {...scaleIn}
          className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-6 md:p-8 max-w-4xl mx-auto shadow-lg border border-blue-100"
        >
          <h4 className="text-xl font-bold text-gray-800 mb-6 text-center">Additional Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {[
              {
                icon: AlertCircle,
                color: 'text-red-500',
                title: 'Cancellation Charges',
                desc: 'Will be deducted from the total amount'
              },
              {
                icon: AlertCircle,
                color: 'text-red-500',
                title: 'No Show Policy',
                desc: 'No refund for not cancelling unused bookings'
              },
              {
                icon: CheckCircle,
                color: 'text-green-500',
                title: 'Refund Timeline',
                desc: 'Credited within 10 bank working days'
              },
              {
                icon: Calendar,
                color: 'text-blue-500',
                title: 'Postponement',
                desc: 'Subject to availability (once only)'
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-3 p-4 bg-white rounded-xl"
              >
                <item.icon className={`w-6 h-6 ${item.color} mt-1 flex-shrink-0`} />
                <div>
                  <p className="font-medium text-gray-800">{item.title}</p>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* Terms & Conditions */}
      <motion.section
        {...fadeInUp}
        className="bg-gradient-to-b from-gray-50 to-white py-16 animate-section"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
              Terms & Conditions
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Important guidelines for your stay</p>
          </div>
          
          <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-10 max-w-5xl mx-auto border border-gray-100">
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
            >
              {terms.map((term, index) => {
                const Icon = term.icon;
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ x: 10 }}
                    className="group bg-gray-50 rounded-2xl p-4 md:p-6 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300 hover:shadow-lg border border-gray-100"
                  >
                    <div className="flex items-start gap-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="p-3 bg-white rounded-xl shadow-sm group-hover:shadow-md transition-shadow flex-shrink-0"
                      >
                        <Icon className="w-6 h-6 text-blue-600" />
                      </motion.div>
                      <span className="text-gray-700 font-medium flex-1">{term.text}</span>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
            
            {/* Important Notes */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-12 p-6 md:p-8 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl border-2 border-yellow-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <motion.div
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                  className="p-3 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-xl"
                >
                  <AlertCircle className="w-6 h-6 text-white" />
                </motion.div>
                <h4 className="text-xl md:text-2xl font-bold text-gray-800">Important Notes</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "All prices exclude applicable taxes",
                  "Postponement subject to availability (once only)",
                  "Drink responsibly, do not drink and drive",
                  "Declaration form required for adventure activities"
                ].map((note, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-700">{note}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1, rotate: 360 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-4 right-4 md:bottom-8 md:right-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 md:p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 z-40"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6 -rotate-90" />
      </motion.button>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className='mt-10'
      >
        <Footer />
      </motion.div>

      {/* Custom Styles */}
      <style jsx>{`
        .glass-effect {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(10px);
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        .floating {
          animation: float 3s ease-in-out infinite;
        }
        
        .accommodation-card:hover {
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </div>
  );
};

export default Accommodation;