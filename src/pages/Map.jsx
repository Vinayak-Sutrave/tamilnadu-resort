import React, { useState, useEffect } from 'react'
import {
  MapPin,
  Navigation,
  Car,
  CarFront,
  Bus,
  Phone,
  Clock,
  MapIcon,
  ChevronUp,
  Train,
  Plane,
  Hotel,
  Sparkles,
  Shield,
  Wifi,
  Coffee,
  Utensils,
  Waves,
  Mountain,
  ParkingCircle,
  Users,
  Star,
  Mail,
  MessageCircle,
  ExternalLink,
  Route,
  Download,
  Share2,
  Heart,
  ZoomIn,
  ZoomOut,
  Compass,
  ShoppingBag
} from 'lucide-react'
import toast from 'react-hot-toast'
import Footer from '../components/Footer'
import { motion, AnimatePresence } from 'framer-motion'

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
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12
    }
  }
}

const cardVariants = {
  hidden: { scale: 0.95, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 25
    }
  },
  hover: {
    y: -8,
    scale: 1.02,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 25
    }
  },
  tap: {
    scale: 0.98
  }
}

const floatingButtonVariants = {
  initial: { y: 20, opacity: 0 },
  animate: { 
    y: 0, 
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 25
    }
  },
  hover: {
    y: -5,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 25
    }
  }
}

const mapLoadingVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: {
      duration: 0.5
    }
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.3
    }
  }
}

const transportCardVariants = {
  hidden: { 
    scale: 0.8, 
    opacity: 0,
    rotateX: -15
  },
  visible: (i) => ({
    scale: 1,
    opacity: 1,
    rotateX: 0,
    transition: {
      delay: i * 0.1,
      type: "spring",
      stiffness: 150,
      damping: 20
    }
  }),
  hover: {
    y: -10,
    scale: 1.05,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 25
    }
  }
}

const Map = () => {
  const resortLat = 12.61842
  const resortLng = 77.88992
  const [activeTransport, setActiveTransport] = useState('car')
  const [mapLoaded, setMapLoaded] = useState(false)
  const [savedLocation, setSavedLocation] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const openMaps = () => {
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${resortLat},${resortLng}`,
      '_blank'
    )
    toast.success('Opening Google Maps...', {
      icon: '🗺️',
      style: {
        background: 'linear-gradient(to right, #10b981, #0ea5e9)',
        color: 'white',
      }
    })
  }

  const handleTransport = (type, name) => {
    setActiveTransport(type)
    if (type === 'car') {
      window.open(
        `https://www.google.com/maps/dir/?api=1&destination=${resortLat},${resortLng}&travelmode=driving`,
        '_blank'
      )
      toast.success(`Opening driving directions to ${name}`, {
        icon: '🚗',
        duration: 3000,
      })
    }
    if (type === 'bus') {
      window.open(
        `https://www.google.com/maps/dir/?api=1&destination=${resortLat},${resortLng}&travelmode=transit`,
        '_blank'
      )
      toast.success(`Opening public transport options to ${name}`, {
        icon: '🚌',
        duration: 3000,
      })
    }
    if (type === 'taxi') {
      toast.success('Call +91 70948 99899 for taxi assistance', {
        duration: 5000,
        icon: '🚕',
        style: {
          background: 'linear-gradient(to right, #8b5cf6, #ec4899)',
          color: 'white',
        }
      })
    }
  }

  const transportOptions = [
    { 
      icon: Car, 
      label: 'By Car', 
      description: 'Self drive or cab',
      time: '1-2 hours from Bangalore',
      color: 'from-blue-500 to-cyan-400',
      bgColor: 'bg-gradient-to-br from-blue-50 to-cyan-50',
      action: 'car'
    },
    { 
      icon: Train, 
      label: 'By Train', 
      description: 'Nearest station: Hosur',
      time: '30 min from station',
      color: 'from-green-500 to-emerald-400',
      bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50',
      action: 'train'
    },
    { 
      icon: Bus, 
      label: 'By Bus', 
      description: 'Direct buses available',
      time: 'Regular services',
      color: 'from-orange-500 to-amber-400',
      bgColor: 'bg-gradient-to-br from-orange-50 to-amber-50',
      action: 'bus'
    },
    { 
      icon: Plane, 
      label: 'By Air', 
      description: 'Nearest airport: Bangalore',
      time: '1.5 hours drive',
      color: 'from-purple-500 to-pink-400',
      bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50',
      action: 'flight'
    },
    { 
      icon: CarFront, 
      label: 'Taxi Service', 
      description: '24/7 available',
      time: 'Book in advance',
      color: 'from-red-500 to-rose-400',
      bgColor: 'bg-gradient-to-br from-red-50 to-rose-50',
      action: 'taxi'
    },
  ]

  const amenities = [
    { icon: ParkingCircle, label: 'Free Parking' },
    { icon: Wifi, label: 'High-speed WiFi' },
    { icon: Utensils, label: 'Multi-cuisine Restaurant' },
    { icon: Coffee, label: '24/7 Café' },
    { icon: Users, label: 'Conference Rooms' },
    { icon: Shield, label: '24/7 Security' },
  ]

  const shareLocation = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Chili Pili Resort',
        text: 'Check out this amazing resort in Krishnagiri!',
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to clipboard!', {
        icon: '📋',
      })
    }
  }

  const downloadDirections = () => {
    toast.success('Directions PDF will be sent to your email!', {
      icon: '📥',
      duration: 4000,
    })
  }

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative bg-gradient-to-br from-emerald-50 via-cyan-50 to-blue-50 min-h-screen"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-emerald-200 to-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        />
        <motion.div 
          animate={{
            x: [0, -50, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-cyan-200 to-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        />
      </div>

      {/* Hero Header with Animation */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="relative text-center py-12 md:py-24 px-4 sm:px-6 lg:px-8"
      >
        <motion.div 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/10 to-sky-500/10 border border-emerald-200/50"
        >
          <Sparkles className="w-4 h-4 text-emerald-500" />
          <span className="text-sm font-semibold text-emerald-700">Easy Navigation</span>
        </motion.div>
        
        <motion.h1 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-6"
        >
          Find Your Way to 
          <motion.span 
            initial={{ backgroundPosition: "0% 50%" }}
            animate={{ backgroundPosition: "100% 50%" }}
            transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            className="block mt-2 bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500 bg-clip-text text-transparent bg-[length:200%_auto]"
          >
            Chili Pili Resort
          </motion.span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-6 max-w-3xl mx-auto text-lg sm:text-xl text-gray-600 leading-relaxed px-4"
        >
          Nestled in the serene hills of Krishnagiri, Tamil Nadu. 
          Your perfect getaway is just a few clicks away.
        </motion.p>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center gap-4 px-4"
        >
          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
            onClick={openMaps}
            className="group w-full sm:w-auto flex items-center justify-center gap-3 px-6 py-4 sm:px-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-sky-600 text-white font-semibold hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300"
          >
            <Navigation className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Open Live Directions
            <ExternalLink className="w-4 h-4 ml-2" />
          </motion.button>
          
          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
            onClick={shareLocation}
            className="group w-full sm:w-auto flex items-center justify-center gap-3 px-6 py-4 sm:px-8 rounded-2xl bg-white/80 backdrop-blur-sm border-2 border-gray-200 text-gray-700 font-semibold hover:border-emerald-300 hover:bg-white transition-all duration-300"
          >
            <Share2 className="w-5 h-5" />
            Share Location
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Main Content */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          
          {/* Left Column - Map and Directions */}
          <div className="lg:col-span-2 space-y-6 md:space-y-8">
            {/* Interactive Map Card */}
            <motion.div
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl md:shadow-2xl overflow-hidden border border-white/20"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 sm:px-6 md:px-8 py-4 md:py-6 bg-gradient-to-r from-emerald-600 to-sky-600">
                <div className="flex items-center gap-3 mb-3 sm:mb-0">
                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="p-2 bg-white/20 rounded-xl"
                  >
                    <MapIcon className="text-white w-5 h-5 md:w-6 md:h-6" />
                  </motion.div>
                  <div>
                    <h3 className="text-white text-xl sm:text-2xl font-bold">
                      Interactive Resort Map
                    </h3>
                    <p className="text-emerald-100 text-xs sm:text-sm flex items-center gap-2 mt-1">
                      <Compass className="w-3 h-3 sm:w-4 sm:h-4" />
                      Live location tracking available
                    </p>
                  </div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSavedLocation(!savedLocation)}
                  className="self-end sm:self-center p-2 sm:p-3 rounded-full bg-white/20 hover:bg-white/30 transition"
                >
                  <Heart 
                    className={`w-4 h-4 sm:w-5 sm:h-5 ${savedLocation ? 'fill-red-500 text-red-500' : 'text-white'}`}
                  />
                </motion.button>
              </div>

              <div className="relative h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden rounded-b-3xl">
                {/* Map Loading State */}
                <AnimatePresence>
                  {!mapLoaded && (
                    <motion.div
                      variants={mapLoadingVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 z-10"
                    >
                      <div className="text-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-emerald-500 border-t-transparent rounded-full mx-auto"
                        />
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.3 }}
                          className="mt-4 text-sm sm:text-base text-gray-600 font-medium"
                        >
                          Loading interactive map...
                        </motion.p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: mapLoaded ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <iframe
                    src="https://maps.geoapify.com/v1/staticmap?style=osm-bright&width=800&height=500&center=lonlat:77.88992,12.61842&zoom=14&marker=lonlat:77.88992,12.61842;color:%23ff0000;size:large&apiKey=4b7eec52f3704c4698ac67ef059bd2b9"
                    className="absolute inset-0 w-full h-full"
                    loading="lazy"
                    title="Chili Pili Resort Map"
                    onLoad={() => setMapLoaded(true)}
                  />
                </motion.div>

                {/* Map Controls */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <motion.button 
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 sm:p-3 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg"
                  >
                    <ZoomIn className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 sm:p-3 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg"
                  >
                    <ZoomOut className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
                  </motion.button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 sm:px-6 md:px-8 py-4 md:py-6 bg-gradient-to-r from-gray-50 to-white space-y-4 sm:space-y-0">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 text-gray-600"
                  >
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
                    <div>
                      <p className="font-semibold text-sm sm:text-base">~1 hr from Hosur</p>
                      <p className="text-xs sm:text-sm text-gray-500">2.5 hrs from Bangalore</p>
                    </div>
                  </motion.div>
                  <div className="hidden sm:block h-8 w-px bg-gray-300"></div>
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 text-gray-600"
                  >
                    <Route className="w-4 h-4 sm:w-5 sm:h-5 text-sky-600" />
                    <div>
                      <p className="font-semibold text-sm sm:text-base">Easy Access</p>
                      <p className="text-xs sm:text-sm text-gray-500">Well-connected roads</p>
                    </div>
                  </motion.div>
                </div>
                
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={downloadDirections}
                    className="flex items-center justify-center gap-2 px-4 py-3 sm:px-5 rounded-xl bg-gradient-to-r from-gray-700 to-gray-900 text-white hover:shadow-lg transition text-sm sm:text-base"
                  >
                    <Download className="w-4 h-4" />
                    Save Directions
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={openMaps}
                    className="flex items-center justify-center gap-2 px-4 py-3 sm:px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 text-white hover:shadow-lg hover:shadow-emerald-500/30 transition text-sm sm:text-base"
                  >
                    <Navigation className="w-4 h-4 sm:w-5 sm:h-5" />
                    Start Navigation
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Transport Options Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl md:shadow-2xl p-4 sm:p-6 md:p-8 border border-white/20"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Choose Your Journey</h3>
              <p className="text-gray-600 text-sm sm:text-base mb-6 md:mb-8">Select your preferred mode of transportation</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {transportOptions.map((option, index) => (
                  <motion.div
                    key={option.label}
                    custom={index}
                    variants={transportCardVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleTransport(option.action, option.label)}
                    className={`group cursor-pointer ${option.bgColor} rounded-2xl p-4 sm:p-6 border-2 transition-all duration-300 ${
                      activeTransport === option.action 
                        ? 'border-emerald-500 shadow-lg md:shadow-xl' 
                        : 'border-transparent hover:border-emerald-300'
                    }`}
                  >
                    <motion.div 
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-r ${option.color} flex items-center justify-center mb-3 sm:mb-4`}
                    >
                      <option.icon className="text-white w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
                    </motion.div>
                    <h4 className="font-bold text-gray-800 text-base sm:text-lg">{option.label}</h4>
                    <p className="text-gray-600 text-xs sm:text-sm mt-1">{option.description}</p>
                    <div className="flex items-center justify-between mt-3 sm:mt-4">
                      <span className="text-xs sm:text-sm font-semibold text-gray-700">{option.time}</span>
                      <motion.div 
                        animate={{ 
                          scale: activeTransport === option.action ? [1, 1.2, 1] : 1
                        }}
                        transition={{ repeat: activeTransport === option.action ? Infinity : 0, duration: 2 }}
                        className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${activeTransport === option.action ? 'bg-emerald-500' : 'bg-gray-300'}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Details and Contact */}
          <div className="space-y-6 md:space-y-8">
            {/* Address Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-white to-gray-50/50 backdrop-blur-xl rounded-3xl shadow-xl md:shadow-2xl p-4 sm:p-6 md:p-8 border border-white/20"
            >
              <h3 className="flex items-center gap-3 text-xl sm:text-2xl font-bold text-gray-900 mb-4 md:mb-6">
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="p-2 bg-gradient-to-r from-red-100 to-red-50 rounded-xl"
                >
                  <MapPin className="text-red-500 w-5 h-5 sm:w-6 sm:h-6" />
                </motion.div>
                Resort Address
              </h3>

              <div className="space-y-4">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-4 sm:p-6 border border-emerald-100"
                >
                  <div className="space-y-3">
                    <p className="font-bold text-base sm:text-lg text-gray-800">Chili Pili Resort</p>
                    <div className="space-y-2 text-sm sm:text-base text-gray-700">
                      <motion.p 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex items-start gap-2"
                      >
                        <span className="text-emerald-600 font-medium">📍</span>
                        Survey No: 979/5, 987/4, 987/5
                      </motion.p>
                      <motion.p 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 }}
                        className="flex items-start gap-2"
                      >
                        <span className="text-emerald-600 font-medium">🏡</span>
                        Chinnigiripalli Village
                      </motion.p>
                      <motion.p 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 }}
                        className="flex items-start gap-2"
                      >
                        <span className="text-emerald-600 font-medium">🏞️</span>
                        Thymadurgam Post, Shoolagiri Taluk
                      </motion.p>
                      <motion.p 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.9 }}
                        className="flex items-start gap-2"
                      >
                        <span className="text-emerald-600 font-medium">🗺️</span>
                        Krishnagiri District, Tamil Nadu
                      </motion.p>
                      <motion.p 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.0 }}
                        className="flex items-start gap-2 mt-4 pt-4 border-t border-emerald-100"
                      >
                        <span className="text-emerald-600 font-medium">📮</span>
                        <span className="font-bold">PIN: 635119</span>
                      </motion.p>
                    </div>
                  </div>
                </motion.div>

                {/* Contact Options */}
                <div className="space-y-3">
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      toast.success('Calling +91 8550000366', {
                        icon: '📞',
                        style: {
                          background: 'linear-gradient(to right, #10b981, #0ea5e9)',
                          color: 'white',
                        }
                      })
                      window.open('tel:+918550000366')
                    }}
                    className="group w-full flex items-center justify-between p-3 sm:p-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white hover:shadow-xl hover:shadow-emerald-500/30 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <motion.div 
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className="p-2 bg-white/20 rounded-xl"
                      >
                        <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                      </motion.div>
                      <div className="text-left">
                        <p className="font-semibold text-sm sm:text-base">Call Resort</p>
                        <p className="text-emerald-100 text-xs sm:text-sm">+91 8550000366</p>
                      </div>
                    </div>
                    <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 opacity-0 group-hover:opacity-100 transition" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      toast.success('Opening WhatsApp chat...', {
                        icon: '💬',
                      })
                      window.open('https://wa.me/918550000366')
                    }}
                    className="group w-full flex items-center justify-between p-3 sm:p-4 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-400 text-white hover:shadow-xl hover:shadow-green-500/30 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <motion.div 
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className="p-2 bg-white/20 rounded-xl"
                      >
                        <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                      </motion.div>
                      <div className="text-left">
                        <p className="font-semibold text-sm sm:text-base">WhatsApp</p>
                        <p className="text-emerald-100 text-xs sm:text-sm">Quick chat support</p>
                      </div>
                    </div>
                    <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 opacity-0 group-hover:opacity-100 transition" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      toast.success('Opening email composer...', {
                        icon: '📧',
                      })
                      window.open('mailto:info@chilipiliresort.com')
                    }}
                    className="group w-full flex items-center justify-between p-3 sm:p-4 rounded-2xl bg-gradient-to-r from-sky-600 to-blue-500 text-white hover:shadow-xl hover:shadow-blue-500/30 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <motion.div 
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className="p-2 bg-white/20 rounded-xl"
                      >
                        <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                      </motion.div>
                      <div className="text-left">
                        <p className="font-semibold text-sm sm:text-base">Email Us</p>
                        <p className="text-blue-100 text-xs sm:text-sm">info@chilipiliresort.com</p>
                      </div>
                    </div>
                    <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 opacity-0 group-hover:opacity-100 transition" />
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Amenities Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-br from-white to-gray-50/50 backdrop-blur-xl rounded-3xl shadow-xl md:shadow-2xl p-4 sm:p-6 md:p-8 border border-white/20"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Resort Amenities</h3>
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3 sm:gap-4"
              >
                {amenities.map((amenity, index) => (
                  <motion.div
                    key={amenity.label}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-xl bg-gradient-to-r from-gray-50 to-white hover:from-emerald-50 hover:to-teal-50 transition-all group"
                  >
                    <motion.div 
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="p-1 sm:p-2 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-lg"
                    >
                      <amenity.icon className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
                    </motion.div>
                    <span className="text-xs sm:text-sm font-medium text-gray-700 truncate">{amenity.label}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Floating Action Buttons */}
      <div className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 flex flex-col gap-3 z-50">
        <motion.button
          variants={floatingButtonVariants}
          initial="initial"
          animate="animate"
          whileHover="hover"
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="p-3 sm:p-4 bg-gradient-to-r from-emerald-600 to-sky-600 text-white rounded-full shadow-2xl hover:shadow-emerald-500/40 transition-all"
        >
          <ChevronUp className="w-5 h-5 sm:w-6 sm:h-6" />
        </motion.button>
        
        <motion.button
          variants={floatingButtonVariants}
          initial="initial"
          animate="animate"
          whileHover="hover"
          whileTap={{ scale: 0.9 }}
          onClick={shareLocation}
          className="p-3 sm:p-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full shadow-2xl hover:shadow-purple-500/40 transition-all"
        >
          <Share2 className="w-5 h-5 sm:w-6 sm:h-6" />
        </motion.button>
      </div>

      <Footer />
    </motion.section>
  )
}

export default Map