// components/DayOutDetails.jsx
import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Users,
  Clock,
  CheckCircle2,
  Activity,
  Utensils,
  Wine,
  Shield,
  AlertTriangle,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  User,
  PhoneCall,
  Mail as MailIcon,
  MessageSquare,
  X,
  ChevronDown,
  ChevronUp,
  Info,
  Sparkles,
  Award,
  Coffee,
  Cake,
  Home,
  ChevronRight
} from 'lucide-react';
import gsap from 'gsap';
import Footer from '../components/Footer';

const DayOutDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    adults: 1,
    kids: 0,
    specialRequests: ''
  });
  const [showForm, setShowForm] = useState(false);
  const [step, setStep] = useState(1);
  
  const contentRef = useRef(null);
  const formRef = useRef(null);
  const detailsRef = useRef(null);

  // Default package if none is passed
  const defaultPackage = {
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
    buttonText: "BOOK GETAWAY",
    description: "Full day package with all meals and maximum adventure activities"
  };

  const pkg = location.state?.package || defaultPackage;
  const showBookingForm = location.state?.showBookingForm || false;
  const showContactForm = location.state?.showContactForm || false;

  // Adventure activities from previous data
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
  const importantTerms = [
    "Prior Reservation / Booking Mandatory.",
    "Guests should produce valid Indian Govt. ID during Check-in",
    "Person booking & staying should be above 21 years of age",
    "People below 12 years not recommended/allowed to camp",
    "Outside beverages & eatables are strictly prohibited",
    "Swimming Costume Nylon/Polyester wear Mandatory",
    "Drink Responsibly, do not drink and drive"
  ];

  useEffect(() => {
    // Auto-show form if coming from BOOK GETAWAY button
    if (showBookingForm) {
      setShowForm(true);
      setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    }

    // GSAP animations
    const ctx = gsap.context(() => {
      // Content animation
      gsap.from(contentRef.current, {
        duration: 1,
        y: 30,
        opacity: 0,
        ease: "power3.out",
        delay: 0.2
      });

      // Package details animation
      gsap.from(detailsRef.current, {
        duration: 1,
        x: -50,
        opacity: 0,
        ease: "power2.out",
        delay: 0.4
      });

      // Price tag animation
      gsap.from(".price-tag-animation", {
        duration: 1,
        scale: 0,
        rotation: 360,
        ease: "back.out(1.7)",
        delay: 0.6
      });

      // Form animation when shown
      if (showBookingForm) {
        gsap.from(formRef.current, {
          duration: 0.8,
          y: 50,
          opacity: 0,
          ease: "power2.out",
          delay: 0.8
        });
      }

      // Floating animation for highlights
      gsap.to(".float-element", {
        y: -5,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });

    return () => ctx.revert();
  }, [showBookingForm]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Handle final submission
      alert(`Booking confirmed for ${bookingData.adults} adults and ${bookingData.kids} kids!\nTotal: ₹${calculateTotal()}\nConfirmation will be sent to ${bookingData.email}`);
      navigate('/');
    }
  };

  const calculateTotal = () => {
    return (bookingData.adults * pkg.adultPrice) + (bookingData.kids * (pkg.kidPrice || 0));
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 text-gray-800">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBackToHome}
              className="flex items-center gap-2 text-amber-700 hover:text-amber-800 font-medium"
            >
              <Home className="w-5 h-5" />
              Back to Packages
            </button>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-full hover:from-amber-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105"
            >
              View All Packages
            </button>
          </div>
        </div>
      </nav>

      <div ref={contentRef} className="max-w-7xl mx-auto px-4 py-8">
        {/* Package Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600">
            {pkg.title}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-4 text-lg text-amber-700">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>{pkg.duration}</span>
            </div>
            {pkg.minGroup && (
              <>
                <div className="w-1 h-1 bg-amber-500 rounded-full"></div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span>Minimum {pkg.minGroup} people</span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Package Details */}
          <div ref={detailsRef} className="lg:col-span-2 space-y-8">
            {/* Package Overview */}
            <div className="glass-effect p-6 rounded-2xl border border-amber-200">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-6 h-6 text-amber-600" />
                <h2 className="text-2xl font-bold">Package Overview</h2>
              </div>
              <p className="text-gray-700 mb-6">{pkg.description}</p>
              
              {/* Price Display */}
              <div className="price-tag-animation bg-gradient-to-r from-amber-500 to-orange-500 p-6 rounded-xl text-white text-center mb-6">
                <div className="text-5xl font-bold mb-2">₹{pkg.adultPrice}</div>
                <div className="text-lg">Per Adult {pkg.kidPrice && <span className="text-amber-100">• ₹{pkg.kidPrice} Per Kid</span>}</div>
                <div className="text-sm opacity-90">(Taxes applicable)</div>
              </div>

              {/* Activities Section */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <Activity className="w-6 h-6 text-amber-600" />
                  <h3 className="text-xl font-bold">Included Activities</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {pkg.highlights.map((activity, index) => (
                    <div key={index} className="float-element flex items-start gap-3 p-3 bg-amber-50 rounded-lg border border-amber-100">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{activity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Food & Beverage Section */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Utensils className="w-6 h-6 text-amber-600" />
                  <h3 className="text-xl font-bold">Food & Beverage</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {pkg.foodBeverage.map((item, index) => (
                    <div key={index} className="float-element flex items-start gap-3 p-3 bg-amber-50 rounded-lg border border-amber-100">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Adventure Activities */}
            <div className="glass-effect p-6 rounded-2xl border border-amber-200">
              <div className="flex items-center gap-3 mb-6">
                <Award className="w-6 h-6 text-amber-600" />
                <h2 className="text-2xl font-bold">Adventure Activities</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {adventureActivities.map((activity, index) => (
                  <div key={index} className="p-3 bg-white rounded-lg border border-amber-100 hover:border-amber-300 transition-colors">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700">{activity.name}</span>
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
                  </div>
                ))}
              </div>
            </div>

            {/* Important Terms */}
            <div className="glass-effect p-6 rounded-2xl border border-red-200 bg-red-50">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-red-600" />
                <h2 className="text-2xl font-bold text-red-800">Important Terms & Conditions</h2>
              </div>
              <ul className="space-y-3">
                {importantTerms.map((term, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <span className="text-red-700">{term}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column - Booking/Contact Form */}
          <div className="space-y-8">
            {/* Quick Summary */}
            <div className="glass-effect p-6 rounded-2xl border border-amber-200">
              <h3 className="text-xl font-bold mb-4">Package Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-semibold">{pkg.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Adult Price:</span>
                  <span className="font-bold text-amber-700">₹{pkg.adultPrice}</span>
                </div>
                {pkg.kidPrice && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Kid Price:</span>
                    <span className="font-bold text-amber-700">₹{pkg.kidPrice}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Minimum Age:</span>
                  <span className="font-semibold">12+ years</span>
                </div>
                {pkg.minGroup && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Group Size:</span>
                    <span className="font-semibold">Min. {pkg.minGroup}</span>
                  </div>
                )}
              </div>

              {/* Quick Action Buttons */}
              <div className="mt-6 space-y-3">
                {pkg.buttonText === "BOOK GETAWAY" ? (
                  <button
                    onClick={() => setShowForm(!showForm)}
                    className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-[1.02]"
                  >
                    {showForm ? 'Hide Booking Form' : 'Book This Package'}
                  </button>
                ) : (
                  <button
                    onClick={() => setShowForm(!showForm)}
                    className="w-full py-3 bg-gradient-to-r from-gray-700 to-gray-800 text-white font-bold rounded-xl hover:from-gray-800 hover:to-gray-900 transition-all duration-300 transform hover:scale-[1.02]"
                  >
                    {showForm ? 'Hide Contact Form' : 'Contact for Group Booking'}
                  </button>
                )}
                
                <button
                  onClick={handleBackToHome}
                  className="w-full py-3 border-2 border-amber-500 text-amber-600 font-bold rounded-xl hover:bg-amber-50 transition-colors"
                >
                  View Other Packages
                </button>
              </div>
            </div>

            {/* Booking/Contact Form */}
            {showForm && (
              <div ref={formRef} className="glass-effect p-6 rounded-2xl border border-amber-200 animate-fadeIn">
                {pkg.buttonText === "BOOK GETAWAY" ? (
                  // Booking Form
                  <form onSubmit={handleSubmit}>
                    <h3 className="text-xl font-bold mb-6 text-center">Book Your Getaway</h3>
                    
                    {/* Step Indicator */}
                    <div className="flex justify-between mb-6">
                      {[1, 2, 3].map((stepNum) => (
                        <div key={stepNum} className="text-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 ${
                            step === stepNum ? 'bg-amber-500 text-white' : 
                            step > stepNum ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
                          }`}>
                            {stepNum}
                          </div>
                          <span className="text-xs">{
                            stepNum === 1 ? 'Details' : 
                            stepNum === 2 ? 'Guests' : 'Confirm'
                          }</span>
                        </div>
                      ))}
                    </div>

                    {/* Step 1: Personal Details */}
                    {step === 1 && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={bookingData.name}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2 border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                            placeholder="Enter your full name"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={bookingData.email}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2 border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                            placeholder="Enter your email"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={bookingData.phone}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2 border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                            placeholder="Enter your phone number"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Preferred Date *
                          </label>
                          <input
                            type="date"
                            name="date"
                            value={bookingData.date}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2 border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    )}

                    {/* Step 2: Guest Details */}
                    {step === 2 && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Number of Adults *
                          </label>
                          <div className="flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() => setBookingData(prev => ({ ...prev, adults: Math.max(1, prev.adults - 1) }))}
                              className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center hover:bg-amber-200"
                            >
                              -
                            </button>
                            <span className="text-2xl font-bold">{bookingData.adults}</span>
                            <button
                              type="button"
                              onClick={() => setBookingData(prev => ({ ...prev, adults: prev.adults + 1 }))}
                              className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center hover:bg-amber-200"
                            >
                              +
                            </button>
                            <span className="ml-4 text-gray-600">
                              × ₹{pkg.adultPrice} = ₹{bookingData.adults * pkg.adultPrice}
                            </span>
                          </div>
                        </div>

                        {pkg.kidPrice && (
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Number of Kids (Below 12)
                            </label>
                            <div className="flex items-center gap-4">
                              <button
                                type="button"
                                onClick={() => setBookingData(prev => ({ ...prev, kids: Math.max(0, prev.kids - 1) }))}
                                className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center hover:bg-amber-200"
                              >
                                -
                              </button>
                              <span className="text-2xl font-bold">{bookingData.kids}</span>
                              <button
                                type="button"
                                onClick={() => setBookingData(prev => ({ ...prev, kids: prev.kids + 1 }))}
                                className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center hover:bg-amber-200"
                              >
                                +
                              </button>
                              <span className="ml-4 text-gray-600">
                                × ₹{pkg.kidPrice} = ₹{bookingData.kids * pkg.kidPrice}
                              </span>
                            </div>
                          </div>
                        )}

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Special Requests
                          </label>
                          <textarea
                            name="specialRequests"
                            value={bookingData.specialRequests}
                            onChange={handleInputChange}
                            rows="3"
                            className="w-full px-4 py-2 border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                            placeholder="Any special requirements or requests..."
                          />
                        </div>
                      </div>
                    )}

                    {/* Step 3: Confirmation */}
                    {step === 3 && (
                      <div className="space-y-4">
                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <h4 className="font-bold text-green-800 mb-2">Booking Summary</h4>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span>Package:</span>
                              <span className="font-semibold">{pkg.title}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Date:</span>
                              <span>{bookingData.date || 'To be selected'}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Adults ({bookingData.adults}):</span>
                              <span>₹{bookingData.adults * pkg.adultPrice}</span>
                            </div>
                            {pkg.kidPrice && bookingData.kids > 0 && (
                              <div className="flex justify-between">
                                <span>Kids ({bookingData.kids}):</span>
                                <span>₹{bookingData.kids * pkg.kidPrice}</span>
                              </div>
                            )}
                            <div className="border-t pt-2 mt-2">
                              <div className="flex justify-between font-bold text-lg">
                                <span>Total Amount:</span>
                                <span>₹{calculateTotal()}</span>
                              </div>
                              <div className="text-sm text-gray-500 mt-1">(Taxes applicable)</div>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                          <h4 className="font-bold text-blue-800 mb-2">Booking Policy</h4>
                          <ul className="text-sm space-y-1 text-blue-700">
                            <li>• 50% advance payment required</li>
                            <li>• Valid ID proof mandatory at check-in</li>
                            <li>• Cancellation policy applies</li>
                            <li>• Outside eatables prohibited</li>
                          </ul>
                        </div>
                      </div>
                    )}

                    {/* Form Navigation */}
                    <div className="mt-6 flex gap-3">
                      {step > 1 && (
                        <button
                          type="button"
                          onClick={() => setStep(step - 1)}
                          className="flex-1 py-3 border-2 border-amber-500 text-amber-600 font-bold rounded-xl hover:bg-amber-50 transition-colors"
                        >
                          Back
                        </button>
                      )}
                      <button
                        type="submit"
                        className={`flex-1 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all duration-300 ${
                          step === 3 ? 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700' : ''
                        }`}
                      >
                        {step === 3 ? 'Confirm Booking' : 'Continue'}
                      </button>
                    </div>
                  </form>
                ) : (
                  // Contact Form for Group Bookings
                  <div>
                    <h3 className="text-xl font-bold mb-6 text-center">Contact for Group Booking</h3>
                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-gray-700 to-gray-800 rounded-full flex items-center justify-center">
                          <PhoneCall className="w-8 h-8 text-white" />
                        </div>
                        <h4 className="font-bold text-gray-800 mb-2">Group Booking Assistance</h4>
                        <p className="text-gray-600">For bookings of 50+ people, please contact our team directly</p>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg">
                          <Phone className="w-5 h-5 text-amber-600" />
                          <div>
                            <div className="font-semibold">Call Us</div>
                            <a href="tel:+918550000366" className="text-amber-700 hover:text-amber-800">
                              +91 8550000366
                            </a>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg">
                          <MailIcon className="w-5 h-5 text-amber-600" />
                          <div>
                            <div className="font-semibold">Email Us</div>
                            <a href="mailto:info@chilipili.com" className="text-amber-700 hover:text-amber-800">
                              info@chilipili.com
                            </a>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg">
                          <MessageSquare className="w-5 h-5 text-amber-600" />
                          <div>
                            <div className="font-semibold">WhatsApp</div>
                            <a href="https://wa.me/918550000366" className="text-amber-700 hover:text-amber-800">
                              +91 8550000366
                            </a>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <h5 className="font-bold text-gray-800 mb-2">Group Booking Benefits</h5>
                        <ul className="text-sm space-y-1 text-gray-600">
                          <li>✓ Customized team building activities</li>
                          <li>✓ Dedicated event coordinator</li>
                          <li>✓ Special group discounts</li>
                          <li>✓ Flexible payment options</li>
                          <li>✓ Exclusive dining arrangements</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Contact Information */}
            <div className="glass-effect p-6 rounded-2xl border border-amber-200">
              <h3 className="text-xl font-bold mb-4">Need Assistance?</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-amber-600" />
                  <div>
                    <div className="text-sm text-gray-600">Call us at</div>
                    <a href="tel:+911234567890" className="text-amber-700 hover:text-amber-800 font-semibold">
                      +91 12345 67890
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-amber-600" />
                  <div>
                    <div className="text-sm text-gray-600">Email us at</div>
                    <a href="mailto:info@chilipili.com" className="text-amber-700 hover:text-amber-800 font-semibold">
                      info@chilipili.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-amber-600" />
                  <div>
                    <div className="text-sm text-gray-600">Visit us at</div>
                    <div className="text-amber-700 font-semibold">Chili pili Resort, Tamilnadu</div>
                  </div>
                </div>
              </div>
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

      {/* Custom Styles */}
      <style jsx>{`
        .glass-effect {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default DayOutDetails;