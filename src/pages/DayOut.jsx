import React, { useEffect, useRef, useState } from 'react';
import {
  Clock,
  Users,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Wine,
  Utensils,
  Activity,
  Award,
  Percent,
  AlertTriangle,
  Phone,
  ChevronDown,
  ChevronUp,
  Info,
  Ban,
  Sparkles,
  ArrowRight,
  Gift,
  ShieldAlert,
  RefreshCw,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '../components/Footer';
import { useNavigate } from "react-router-dom";

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const DayOut = () => {
  const navigate = useNavigate();
  const [expandedPackages, setExpandedPackages] = useState([]);
  const [expandedTerms, setExpandedTerms] = useState(false);
  const [expandedOffers, setExpandedOffers] = useState(false);
  const [expandedCancellation, setExpandedCancellation] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const titleRef = useRef(null);
  const packagesRef = useRef(null);
  const termsRef = useRef(null);
  const offersRef = useRef(null);
  const packagesContainerRef = useRef(null);

  // Package data from images
  const packages = [
    {
      id: 1,
      title: "FULL MANGO",
      duration: "9am to 10pm",
      adultPrice: 3240,
      kidPrice: 1620,
      highlights: [
        "Twenty adventure game Coupons (12yrs and above)",
        "Pool access, mist dance",
        "Use of standard facilities of the resort"
      ],
      foodBeverage: [
        "Welcome beverage, breakfast",
        "Lunch buffet, Hi tea",
        "Live BBQ (one veg or non-veg platter)",
        "A beverage (alcoholic or non-alcoholic) at the bar",
        "Dinner Buffet"
      ],
      minGroup: null,
      type: "fullDay",
      buttonText: "BOOK GETAWAY"
    },
    {
      id: 2,
      title: "THREE QUARTER MANGO",
      duration: "9am to 6pm",
      adultPrice: 2240,
      kidPrice: 1120,
      highlights: [
        "Twelve adventure game Coupons (12yrs and above)",
        "Pool access, mist dance",
        "Use of standard facilities of the resort"
      ],
      foodBeverage: [
        "Welcome beverage, breakfast",
        "Lunch buffet, Hi tea"
      ],
      minGroup: null,
      type: "threeQuarter",
      buttonText: "BOOK GETAWAY"
    },
    {
      id: 3,
      title: "GOLDEN MANGO LUNCH",
      duration: "11am to 6pm",
      adultPrice: 2240,
      kidPrice: 1170,
      highlights: [
        "Twelve adventure game Coupons (12yrs and above)",
        "Pool access, mist dance",
        "Use of standard facilities of the resort"
      ],
      foodBeverage: [
        "Welcome beverage",
        "Live BBQ (one veg or non-veg platter)",
        "A beverage (alcoholic or non-alcoholic) at the bar",
        "Lunch buffet, Hi tea"
      ],
      minGroup: null,
      type: "lunch",
      buttonText: "BOOK GETAWAY"
    },
    {
      id: 4,
      title: "HALF MANGO LUNCH",
      duration: "11am to 6pm",
      adultPrice: 1940,
      kidPrice: 970,
      highlights: [
        "Twelve adventure game Coupons (12yrs and above)",
        "Pool access, mist dance",
        "Use of standard facilities of the resort"
      ],
      foodBeverage: [
        "Welcome beverage",
        "Lunch buffet, Hi tea"
      ],
      minGroup: null,
      type: "halfLunch",
      buttonText: "BOOK GETAWAY"
    },
    {
      id: 5,
      title: "THREE QUARTERS MANGO (WITH TEAM BUILDING)",
      duration: "9am to 6pm",
      adultPrice: 2540,
      kidPrice: null,
      highlights: [
        "Team building activities (2 hours)",
        "Twelve adventure game Coupons (12yrs and above)",
        "Pool access, mist dance",
        "Use of standard facilities of the resort"
      ],
      foodBeverage: [
        "Welcome beverage, breakfast",
        "Lunch buffet, Hi tea"
      ],
      minGroup: 50,
      type: "teamBuilding",
      buttonText: "CONTACT US"
    },
    {
      id: 6,
      title: "DRUNKEN MANGO DINNER",
      duration: "3pm to 10pm",
      adultPrice: 2740,
      kidPrice: null,
      highlights: [
        "Twelve adventure game Coupons (12yrs and above)",
        "Pool access, mist dance",
        "Use of standard facilities of the resort"
      ],
      foodBeverage: [
        "Welcome beverage, Hi tea",
        "Unlimited 2 veg & 2 non-veg starters",
        "IMFL beverages at the bar for 90 minutes",
        "Dinner buffet"
      ],
      minGroup: 50,
      type: "dinner",
      buttonText: "CONTACT US"
    },
    {
      id: 7,
      title: "GOLDEN MANGO DINNER",
      duration: "3pm to 10pm",
      adultPrice: 1890,
      kidPrice: 945,
      highlights: [
        "Twelve adventure game Coupons (12yrs and above)",
        "Pool access, mist dance",
        "Use of standard facilities of the resort"
      ],
      foodBeverage: [
        "Welcome beverage, Hi tea",
        "Live BBQ (one veg or non-veg platter)",
        "A beverage (alcoholic or non-alcoholic) at the bar",
        "Dinner buffet"
      ],
      minGroup: null,
      type: "goldenDinner",
      buttonText: "BOOK GETAWAY"
    },
    {
      id: 8,
      title: "HALF MANGO DINNER",
      duration: "3pm to 10pm",
      adultPrice: 1890,
      kidPrice: 945,
      highlights: [
        "Twelve adventure game Coupons (12yrs and above)",
        "Pool access, mist dance",
        "Use of standard facilities of the resort"
      ],
      foodBeverage: [
        "Welcome beverage, Hi tea",
        "Dinner buffet"
      ],
      minGroup: null,
      type: "halfDinner",
      buttonText: "BOOK GETAWAY"
    }
  ];

  // Adventure activities with coupon requirements
  const adventureActivities = [
    { name: "Archery", coupons: 1 },
    { name: "Bottle/Mango Shooting", coupons: 1 },
    { name: "Commando Net", coupons: 1 },
    { name: "Rock Climbing", coupons: 1 },
    { name: "Quake walk", coupons: 1 },
    { name: "Trampoline", coupons: 1 },
    { name: "Burma Loop", coupons: 1 },
    { name: "Russian Ladder", coupons: 1 },
    { name: "Bamboo Burma", coupons: 1 },
    { name: "Burma Bridge", coupons: 1 },
    { name: "Pyramid Walk", coupons: 1 },
    { name: "Monkey Crawling", coupons: 1 },
    { name: "Skywalk", coupons: 1 },
    { name: "Slack line", coupons: 1 },
    { name: "Rope walk", coupons: 1 },
    { name: "Zip line", coupons: 2 },
    { name: "Water Roller", coupons: 2 },
    { name: "Bull Ride", coupons: 2 },
    { name: "Kayaking", coupons: 3 },
    { name: "Water Zorbing", coupons: 3 },
    { name: "Land Zorbing", coupons: 3 },
    { name: "Fish Spa", coupons: 3 },
    { name: "Paintball (30 bullets)", coupons: "5350/person" }
  ];

  // Terms and conditions
  const termsConditions = [
    "Prior Reservation / Booking Mandatory.",
    "Guests should produce valid Indian Govt. ID during Check-in (Aadhar / PAN / Driving license / Voters ID / Passport).",
    "The person booking & staying should be above 21 years of age.",
    "People below 12 years / old / infants / sick people are not recommended / allowed to camp.",
    "Declaration form to be signed prior to check-in.",
    "Please read terms and conditions thoroughly.",
    "All prices mentioned above exclude applicable taxes.",
    "All kinds of outside beverages & eatables are strictly prohibited.",
    "Standard Facilities include: Swimming Pools / Mist Dance / Indoor & Outdoor Games.",
    "Swimming Costume Nylon / Polyester wear Mandatory. (Towels to be carried)",
    "MC/PA system & Team Building Activities can be provided on request at additional cost.",
    "Drink Responsibly, do not drink and drive. We serve liquor only to people above 21 years.",
    "Adventure activities are coupon based (see activities list). Declaration form to be signed prior participation."
  ];

  // Offers
  const offers = [
    "Book 4 days prior check-in to avail 10% discount on weekdays (Monday – Thursday)."
  ];

  // Cancellation policy
  const cancellationPolicy = [
    "If the cancellation is done 10 days prior to check-in date, 100% shall be refunded.",
    "If the cancellation is done 48 hours prior to the check-in date, 25% of the total amount shall be deducted.",
    "If the cancellation is done less than 48 hours prior to the check-in date, the advance amount shall not be refunded.",
    "Cancellation charges will be deducted from the total amount.",
    "No refund is allowed for not utilizing or not cancelling the booking.",
    "Once the booking is postponed there shall be no refund.",
    "Refunds for canceled booking will be automatically credited to the guest account within 10 bank working days from the date of check-in.",
    "Postponement is done subject to the availability and can be processed only once.",
    "Preponement / postponement please contact our customer care."
  ];

  // Toggle package details
  const togglePackage = (id) => {
    if (expandedPackages.includes(id)) {
      setExpandedPackages(expandedPackages.filter(pkgId => pkgId !== id));
    } else {
      setExpandedPackages([...expandedPackages, id]);
    }
  };

  // Animation effects - Fixed for all screens
  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.from(titleRef.current, {
        duration: 1,
        y: -50,
        opacity: 0,
        ease: "power3.out",
        delay: 0.2
      });

      // Floating animation for price tags - Works on all screens
      gsap.to(".price-tag", {
        y: -5,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.2
      });

      // Only run scroll animations on larger screens
      if (window.innerWidth > 768) {
        // Packages animation
        gsap.from(packagesRef.current, {
          scrollTrigger: {
            trigger: packagesRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          },
          duration: 1,
          y: 50,
          opacity: 0,
          ease: "power2.out"
        });

        // Terms animation
        gsap.from(termsRef.current, {
          scrollTrigger: {
            trigger: termsRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          },
          duration: 1,
          x: -50,
          opacity: 0,
          ease: "power2.out"
        });

        // Offers animation
        gsap.from(offersRef.current, {
          scrollTrigger: {
            trigger: offersRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          },
          duration: 1,
          x: 50,
          opacity: 0,
          ease: "power2.out"
        });

        // Stagger animation for package cards
        gsap.from(".package-card", {
          scrollTrigger: {
            trigger: packagesContainerRef.current,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          },
          duration: 0.8,
          y: 30,
          opacity: 0,
          stagger: 0.1,
          ease: "power2.out"
        });
      }
    });

    return () => ctx.revert();
  }, []);

  // Animation variants for Framer Motion
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const fadeInUp = {
    initial: { y: 30, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.5 }
  };

  const scaleIn = {
    initial: { scale: 0.9, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { duration: 0.3 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 text-gray-800 px-4 py-4 md:p-8">
      {/* Background Elements - Reduced for mobile */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-4 md:left-10 w-32 h-32 md:w-64 md:h-64 bg-amber-200/20 rounded-full blur-2xl md:blur-3xl"></div>
        <div className="absolute bottom-10 right-4 md:right-10 w-48 h-48 md:w-96 md:h-96 bg-orange-200/10 rounded-full blur-2xl md:blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Mobile Header Navigation - Only shown on mobile */}
        <div className="md:hidden fixed top-4 left-4 right-4 z-50">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 flex justify-between items-center shadow-lg">
            <h2 className="text-lg font-bold text-amber-700">Day Out Packages</h2>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg bg-amber-100 hover:bg-amber-200 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden fixed top-20 left-4 right-4 z-50 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-2xl border border-amber-100"
            >
              <div className="space-y-3">
                <button
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full p-3 text-left rounded-lg bg-amber-50 hover:bg-amber-100 transition-colors"
                >
                  Packages
                </button>
                <button
                  onClick={() => {
                    const termsSection = document.querySelector('#terms');
                    termsSection?.scrollIntoView({ behavior: 'smooth' });
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full p-3 text-left rounded-lg bg-amber-50 hover:bg-amber-100 transition-colors"
                >
                  Terms & Conditions
                </button>
                <button
                  onClick={() => {
                    const offersSection = document.querySelector('#offers');
                    offersSection?.scrollIntoView({ behavior: 'smooth' });
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full p-3 text-left rounded-lg bg-amber-50 hover:bg-amber-100 transition-colors"
                >
                  Offers
                </button>
                <button
                  onClick={() => {
                    const facilitiesSection = document.querySelector('#facilities');
                    facilitiesSection?.scrollIntoView({ behavior: 'smooth' });
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full p-3 text-left rounded-lg bg-amber-50 hover:bg-amber-100 transition-colors"
                >
                  Facilities
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header - Adjusted for mobile */}
        <header className="text-center mb-8 md:mb-16 pt-16 md:pt-8">
          <motion.div
            ref={titleRef}
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-block"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 tracking-tight md:tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600">
              DAY OUT
              <br className="md:hidden" />
              <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">PACKAGES</span>
            </h1>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base md:text-lg lg:text-xl text-amber-700 font-medium">
              <div className="flex items-center gap-1 sm:gap-2">
                <Activity className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-xs sm:text-sm md:text-base">Adventure Activities</span>
              </div>
              <div className="hidden sm:block w-1 h-1 bg-amber-500 rounded-full"></div>
              <div className="flex items-center gap-1 sm:gap-2">
                <Utensils className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-xs sm:text-sm md:text-base">Food & Beverages</span>
              </div>
              <div className="hidden sm:block w-1 h-1 bg-amber-500 rounded-full"></div>
              <div className="flex items-center gap-1 sm:gap-2">
                <Wine className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-xs sm:text-sm md:text-base">Entertainment</span>
              </div>
            </div>
          </motion.div>
        </header>

        {/* Packages Grid */}
        <section ref={packagesRef} className="mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-3 mb-6 md:mb-8">
            <Award className="w-6 h-6 md:w-8 md:h-8 text-amber-600" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">Available Packages</h2>
            <Award className="w-6 h-6 md:w-8 md:h-8 text-amber-600" />
          </div>
          
          <motion.div
            ref={packagesContainerRef}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {packages.map((pkg) => (
              <motion.div
                key={pkg.id}
                variants={itemVariants}
                className="package-card bg-white/80 backdrop-blur-sm rounded-xl md:rounded-2xl overflow-hidden border border-amber-200 hover:border-amber-400 transition-all duration-300 hover:shadow-lg md:hover:shadow-xl shadow-md"
              >
                {/* Package Header */}
                <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-3 sm:p-4 text-white">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg sm:text-xl font-bold leading-tight">{pkg.title}</h3>
                    <button
                      onClick={() => togglePackage(pkg.id)}
                      className="p-1 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      {expandedPackages.includes(pkg.id) ? 
                        <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5" /> : 
                        <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" />
                      }
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-2 text-xs sm:text-sm">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>{pkg.duration}</span>
                  </div>
                  
                  {pkg.minGroup && (
                    <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm">
                      <Users className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>Min. {pkg.minGroup} people</span>
                    </div>
                  )}
                </div>

                {/* Package Content */}
                <div className="p-4 sm:p-5">
                  {/* Price Section */}
                  <div className="text-center mb-4 sm:mb-6 price-tag">
                    <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-700">
                      ₹{pkg.adultPrice}
                      <span className="text-xs sm:text-sm text-gray-600 ml-2">Per Adult</span>
                    </div>
                    {pkg.kidPrice && (
                      <div className="text-lg sm:text-xl font-semibold text-gray-600 mt-2">
                        ₹{pkg.kidPrice} <span className="text-xs sm:text-sm">Per Kid</span>
                      </div>
                    )}
                    <div className="text-xs text-gray-500 mt-2">(Taxes applicable)</div>
                  </div>

                  {/* Expanded Details */}
                  <AnimatePresence>
                    {expandedPackages.includes(pkg.id) && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-4 overflow-hidden"
                      >
                        {/* Activities */}
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
                            <h4 className="font-semibold text-gray-700 text-sm sm:text-base">Activities</h4>
                          </div>
                          <ul className="space-y-1">
                            {pkg.highlights.map((item, index) => (
                              <li key={index} className="flex items-start gap-2 text-xs sm:text-sm text-gray-600">
                                <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Food & Beverage */}
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Utensils className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
                            <h4 className="font-semibold text-gray-700 text-sm sm:text-base">Food & Beverage</h4>
                          </div>
                          <ul className="space-y-1">
                            {pkg.foodBeverage.map((item, index) => (
                              <li key={index} className="flex items-start gap-2 text-xs sm:text-sm text-gray-600">
                                <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Action Button */}
                  <button
                    onClick={() =>
                      pkg.buttonText === "CONTACT US"
                        ? navigate("/contact")
                        : navigate(`/dayout-details`, { state: pkg })
                    }
                    className={`w-full mt-4 sm:mt-6 py-2 sm:py-3 rounded-lg md:rounded-xl font-bold text-white transition ${
                      pkg.buttonText === "CONTACT US"
                        ? "bg-gray-800 hover:bg-gray-900"
                        : "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600"
                    }`}
                  >
                    <div className="flex justify-center cursor-pointer items-center gap-2 text-sm sm:text-base">
                      {pkg.buttonText === "CONTACT US" ? (
                        <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                      ) : (
                        <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                      )}
                      {pkg.buttonText}
                      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                    </div>
                  </button>

                  {/* View Details Link */}
                  <button
                    onClick={() => togglePackage(pkg.id)}
                    className="w-full cursor-pointer text-center mt-2 sm:mt-3 text-amber-600 hover:text-amber-700 text-xs sm:text-sm font-medium flex items-center justify-center gap-1"
                  >
                    {expandedPackages.includes(pkg.id) ? "Hide Details" : "View Details"}
                    {expandedPackages.includes(pkg.id) ? <ChevronUp className="w-3 h-3 sm:w-4 sm:h-4" /> : <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4" />}
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Offers & Policies */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
          {/* Terms & Conditions */}
          <div ref={termsRef} className="space-y-6" id="terms">
            {/* Important Terms */}
            <motion.div
              {...fadeInUp}
              className="bg-white/80 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 sm:p-6 border border-amber-200 shadow-md"
            >
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 md:w-8 md:h-8 text-red-500" />
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Terms & Conditions</h2>
              </div>
              
              <button
                onClick={() => setExpandedTerms(!expandedTerms)}
                className="w-full flex items-center justify-between p-3 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors mb-4"
              >
                <span className="font-semibold text-sm sm:text-base">Show Important Terms</span>
                {expandedTerms ? <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5" /> : <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" />}
              </button>
              
              <AnimatePresence>
                {expandedTerms && (
                  <motion.ul
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-3 overflow-hidden"
                  >
                    {termsConditions.map((term, index) => (
                      <li key={index} className="flex items-start gap-3">
                        {index < 6 ? (
                          <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 flex-shrink-0 mt-0.5" />
                        ) : (
                          <Info className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                        )}
                        <span className="text-gray-700 text-sm sm:text-base">{term}</span>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Adventure Activities */}
            <motion.div
              {...fadeInUp}
              className="bg-white/80 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 sm:p-6 border border-amber-200 shadow-md"
            >
              <div className="flex items-center gap-3 mb-4">
                <Activity className="w-6 h-6 md:w-8 md:h-8 text-amber-600" />
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Adventure Activities</h2>
              </div>
              <p className="text-gray-600 mb-4 text-sm sm:text-base">Coupon-based activities (per person):</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                {adventureActivities.map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-2 sm:p-3 bg-white rounded-lg border border-amber-100 hover:border-amber-300 transition-colors shadow-sm"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700 text-sm sm:text-base">{activity.name}</span>
                      <div className={`px-2 py-1 rounded-full text-xs font-bold ${
                        typeof activity.coupons === 'number' 
                          ? activity.coupons === 1 
                            ? 'bg-green-100 text-green-800'
                            : activity.coupons === 2
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-purple-100 text-purple-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {typeof activity.coupons === 'number' 
                          ? `${activity.coupons} coupon${activity.coupons > 1 ? 's' : ''}`
                          : `₹${activity.coupons}`
                        }
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Offers & Cancellation */}
          <div className="space-y-6">
            {/* Offers */}
            <motion.div
              ref={offersRef}
              {...fadeInUp}
              className="bg-white/80 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 sm:p-6 border border-amber-200 shadow-md"
              id="offers"
            >
              <div className="flex items-center gap-3 mb-4">
                <Gift className="w-6 h-6 md:w-8 md:h-8 text-green-600" />
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">OFFERS</h2>
              </div>
              
              <button
                onClick={() => setExpandedOffers(!expandedOffers)}
                className="w-full flex items-center justify-between p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors mb-4"
              >
                <span className="font-semibold text-sm sm:text-base">Special Discounts Available</span>
                {expandedOffers ? <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5" /> : <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" />}
              </button>
              
              <AnimatePresence>
                {expandedOffers && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-3 sm:p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200 mb-4">
                      <div className="flex items-center gap-3">
                        <Percent className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                        <div>
                          <h4 className="font-bold text-green-800 text-sm sm:text-base">10% Weekday Discount</h4>
                          <p className="text-green-700 text-xs sm:text-sm">Book 4 days prior check-in on weekdays (Monday – Thursday)</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      {offers.map((offer, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 text-sm sm:text-base">{offer}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Cancellation Policy */}
            <motion.div
              {...fadeInUp}
              className="bg-white/80 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 sm:p-6 border border-amber-200 shadow-md"
            >
              <div className="flex items-center gap-3 mb-4">
                <RefreshCw className="w-6 h-6 md:w-8 md:h-8 text-blue-600" />
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Cancellation Policy</h2>
              </div>
              
              <button
                onClick={() => setExpandedCancellation(!expandedCancellation)}
                className="w-full flex items-center justify-between p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors mb-4"
              >
                <span className="font-semibold text-sm sm:text-base">View Cancellation Details</span>
                {expandedCancellation ? <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5" /> : <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" />}
              </button>
              
              <AnimatePresence>
                {expandedCancellation && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4 overflow-hidden"
                  >
                    {cancellationPolicy.map((policy, index) => (
                      <div 
                        key={index}
                        className="p-3 bg-white rounded-lg border border-blue-100 shadow-sm"
                      >
                        <div className="flex items-start gap-3">
                          {index < 3 ? (
                            <Info className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                          ) : (
                            <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                          )}
                          <span className="text-gray-700 text-sm sm:text-base">{policy}</span>
                        </div>
                      </div>
                    ))}
                    
                    <div className="p-3 sm:p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-3">
                        <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                        <div>
                          <h4 className="font-bold text-blue-800 text-sm sm:text-base">Need Help?</h4>
                          <p className="text-blue-700 text-xs sm:text-sm">For preponement/postponement, contact our customer care</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Important Notes */}
            <motion.div
              {...scaleIn}
              className="bg-white/80 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 sm:p-6 border border-red-200 bg-red-50 shadow-md"
            >
              <div className="flex items-center gap-3 mb-4">
                <ShieldAlert className="w-6 h-6 md:w-8 md:h-8 text-red-600" />
                <h3 className="text-lg sm:text-xl font-bold text-red-800">Important Notes</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Ban className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 mt-0.5" />
                  <span className="text-red-700 text-sm sm:text-base">Outside beverages & eatables strictly prohibited</span>
                </li>
                <li className="flex items-start gap-3">
                  <Wine className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 mt-0.5" />
                  <span className="text-red-700 text-sm sm:text-base">Liquor served only to guests above 21 years</span>
                </li>
                <li className="flex items-start gap-3">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 mt-0.5" />
                  <span className="text-red-700 text-sm sm:text-base">Below 12 years / infants / sick people not allowed</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Standard Facilities */}
        <motion.div
          id="facilities"
          {...fadeInUp}
          className="bg-white/80 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 mb-12 md:mb-16 border border-amber-200 shadow-md"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Award className="w-6 h-6 md:w-8 md:h-8 text-amber-600" />
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-gray-800">Standard Facilities Included</h2>
            <Award className="w-6 h-6 md:w-8 md:h-8 text-amber-600" />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-center p-4 sm:p-6 bg-gradient-to-b from-amber-50 to-white rounded-xl border border-amber-100 shadow-sm"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center">
                <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-amber-700 mb-2">Swimming Pools</h3>
              <p className="text-gray-600 text-sm sm:text-base">Multiple pools with lifeguards</p>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-center p-4 sm:p-6 bg-gradient-to-b from-amber-50 to-white rounded-xl border border-amber-100 shadow-sm"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <Activity className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-blue-700 mb-2">Mist Dance Floor</h3>
              <p className="text-gray-600 text-sm sm:text-base">Cool mist system with DJ music</p>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-center p-4 sm:p-6 bg-gradient-to-b from-amber-50 to-white rounded-xl border border-amber-100 shadow-sm"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                <Utensils className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-green-700 mb-2">Games & Activities</h3>
              <p className="text-gray-600 text-sm sm:text-base">Indoor & outdoor games included</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Back to Top Button - Mobile Optimized */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-4 right-4 md:bottom-8 md:right-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 md:p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 z-40"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6 -rotate-90" />
        </motion.button>

        {/* Footer */}
        <div className='mt-12 md:mt-16'>
          <Footer />
        </div>
      </div>

      {/* Mobile Bottom Navigation - Only shown on mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-amber-200 z-30">
        <div className="flex justify-around p-3">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex flex-col items-center p-2"
          >
            <Award className="w-5 h-5 text-amber-600" />
            <span className="text-xs mt-1">Packages</span>
          </button>
          <button
            onClick={() => {
              const termsSection = document.querySelector('#terms');
              termsSection?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex flex-col items-center p-2"
          >
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <span className="text-xs mt-1">Terms</span>
          </button>
          <button
            onClick={() => {
              const offersSection = document.querySelector('#offers');
              offersSection?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex flex-col items-center p-2"
          >
            <Gift className="w-5 h-5 text-green-600" />
            <span className="text-xs mt-1">Offers</span>
          </button>
          <button
            onClick={() => {
              const facilitiesSection = document.querySelector('#facilities');
              facilitiesSection?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex flex-col items-center p-2"
          >
            <Sparkles className="w-5 h-5 text-blue-600" />
            <span className="text-xs mt-1">Facilities</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DayOut;