import React, { useEffect, useState, useRef } from 'react';
import { 
  Tent, 
  Calendar, 
  Users, 
  MapPin, 
  Clock, 
  Utensils, 
  Activity,
  CheckCircle,
  AlertCircle,
  ChevronDown,
  Star,
  Phone,
  Mail,
  Shield,
  Wine,
  Waves,
  Gamepad2,
  TreePine,
  Heart,
  Sparkles,
  Mountain,
  Flame, 
  ChevronUp,
  X,
  CalendarDays,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '../components/Footer';
import toast from 'react-hot-toast';

const Camping = () => {
  const [showDetails, setShowDetails] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [guests, setGuests] = useState(1);
  const [totalPrice, setTotalPrice] = useState(3000);
  const [liked, setLiked] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const dateContainerRef = useRef(null);

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const scaleIn = {
    initial: { scale: 0.9, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { duration: 0.4 }
  };

  useEffect(() => {
    const basePrice = 3000;
    if (selectedDate) {
      const today = new Date();
      const selected = new Date(selectedDate);
      const dayDifference = Math.ceil((selected - today) / (1000 * 60 * 60 * 24));
      const isWeekday = selected.getDay() >= 1 && selected.getDay() <= 4;
      let discount = 0;

      if (dayDifference >= 4 && isWeekday) {
        discount = 0.1;
      }

      const priceAfterDiscount = basePrice * (1 - discount);
      setTotalPrice(Math.round(priceAfterDiscount * guests));
    } else {
      setTotalPrice(basePrice * guests);
    }
  }, [selectedDate, guests]);

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const tomorrowFormatted = tomorrow.toISOString().split('T')[0];

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'Select Date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  // Generate days for current month
  const generateDaysForMonth = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const days = [];
    
    // Previous month days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDay - 1; i >= 0; i--) {
      const date = new Date(year, month - 1, prevMonthLastDay - i);
      days.push({
        date,
        isCurrentMonth: false,
        isDisabled: date < new Date(today.getFullYear(), today.getMonth(), today.getDate()),
        dateString: date.toISOString().split('T')[0]
      });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      const dateString = date.toISOString().split('T')[0];
      const isToday = date.toDateString() === today.toDateString();
      const isDisabled = date < today;
      const isWeekend = date.getDay() === 0 || date.getDay() === 6;
      const isWeekday = date.getDay() >= 1 && date.getDay() <= 4;
      
      days.push({
        date,
        isCurrentMonth: true,
        isToday,
        isDisabled,
        isWeekend,
        isWeekday,
        dateString
      });
    }

    // Next month days
    const totalCells = 42; // 6 weeks
    const remainingCells = totalCells - days.length;
    for (let i = 1; i <= remainingCells; i++) {
      const date = new Date(year, month + 1, i);
      days.push({
        date,
        isCurrentMonth: false,
        isDisabled: true,
        dateString: date.toISOString().split('T')[0]
      });
    }

    return days;
  };

  // Navigate months
  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const activityCategories = [
    {
      title: '1 Coupon Activities',
      icon: <Activity className="inline mr-2" size={16} />,
      color: 'bg-gradient-to-r from-green-500 to-emerald-600',
      items: [
        'Archery', 'Bottle Shooting', 'Mango Shooting', 'Commando Net',
        'Rock Climbing', 'Quake Walk', 'Trampoline', 'Burma Loop',
        'Russian Ladder', 'Bamboo Burma', 'Burma Bridge', 'Pyramid Walk',
        'Monkey Crawling', 'Skywalk', 'Slack Line', 'Rope Walk'
      ]
    },
    {
      title: '2 Coupons Activities',
      icon: <Activity className="inline mr-2" size={16} />,
      color: 'bg-gradient-to-r from-blue-500 to-cyan-600',
      items: ['Zip Line', 'Water Roller', 'Bull Ride']
    },
    {
      title: '3 Coupons Activities',
      icon: <Activity className="inline mr-2" size={16} />,
      color: 'bg-gradient-to-r from-purple-500 to-pink-600',
      items: ['Kayaking', 'Water Zorbing', 'Land Zorbing', 'Fish Spa']
    },
    {
      title: 'Special Activity',
      icon: <Activity className="inline mr-2" size={16} />,
      color: 'bg-gradient-to-r from-red-500 to-orange-600',
      items: ['Paintball (30 bullets) - ₹535/person']
    }
  ];

  const features = [
    { icon: <Waves />, title: 'Swimming Pool', desc: 'Nylon/Polyester swimwear mandatory' },
    { icon: <Gamepad2 />, title: 'Indoor & Outdoor Games', desc: 'Mist Dance & team activities' },
    { icon: <Utensils />, title: 'Food & Beverages', desc: 'Outside eatables prohibited' },
    { icon: <Shield />, title: 'Safety First', desc: 'Trained staff & equipment' }
  ];

  const highlights = [
    'Prior Reservation Mandatory',
    'Valid Govt ID Required at Check-in',
    'Age 21+ for Booking',
    'No Outside Beverages',
    'Swimming Costume Required'
  ];

  // Days of week
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Quick date options
  const quickDateOptions = [
    { label: 'Tomorrow', getDate: () => {
      const date = new Date();
      date.setDate(date.getDate() + 1);
      return date.toISOString().split('T')[0];
    }},
    { label: 'This Weekend', getDate: () => {
      const date = new Date();
      const day = date.getDay();
      const daysUntilSaturday = 6 - day;
      date.setDate(date.getDate() + daysUntilSaturday);
      return date.toISOString().split('T')[0];
    }},
    { label: 'Next Week', getDate: () => {
      const date = new Date();
      date.setDate(date.getDate() + 7);
      return date.toISOString().split('T')[0];
    }}
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-emerald-50">
      {/* Header */}
      <header className="relative bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10">
            <Tent size={100} />
          </div>
          <div className="absolute bottom-10 right-10">
            <TreePine size={150} />
          </div>
          <div className="absolute top-1/2 left-1/3">
            <Mountain size={120} />
          </div>
        </div>

        <div className="container mx-auto px-4 py-6 md:py-12 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start mb-6 md:mb-8 gap-4">
            <div className="flex items-center gap-3 md:gap-4">
              <div className="bg-white/10 p-2 md:p-3 rounded-xl backdrop-blur-sm">
                <Tent size={28} className="md:w-9 md:h-9 text-amber-300" />
              </div>
              <div>
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                  CAMPING <span className="text-amber-300">(HUT)</span>
                </h1>
                <div className="flex items-center gap-2 mt-1 md:mt-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} className="md:w-4 md:h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-emerald-200 text-sm md:text-base">4.8 • 250+ Reviews</span>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setLiked(!liked)}
              className="bg-white/10 p-2 md:p-3 rounded-xl backdrop-blur-sm hover:bg-white/20 transition-colors group self-start md:self-auto"
            >
              <Heart 
                size={20} 
                className="md:w-6 md:h-6 transition-all duration-300"
                fill={liked ? "currentColor" : "none"}
                color={liked ? "#ef4444" : "white"}
              />
            </button>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6 mb-6 md:mb-8">
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 md:px-6 md:py-3 rounded-2xl inline-flex items-center gap-2 md:gap-3 shadow-lg animate-pulse">
              <Sparkles size={16} className="md:w-5 md:h-5" />
              <span className="text-sm md:text-lg font-semibold">SPECIAL OFFER</span>
              <span className="text-xl md:text-2xl font-bold">₹3,000</span>
              <span className="text-emerald-100 text-sm md:text-base">/person</span>
            </div>

            <div className="flex flex-wrap items-center gap-2 md:gap-4">
              <div className="bg-white/10 backdrop-blur-sm px-3 py-1.5 md:px-4 md:py-2 rounded-xl flex items-center gap-1.5 md:gap-2">
                <Flame size={16} className="md:w-5 md:h-5 text-amber-300" />
                <span className="text-sm md:text-base">Bonfire Included</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-3 py-1.5 md:px-4 md:py-2 rounded-xl flex items-center gap-1.5 md:gap-2">
                <Users size={16} className="md:w-5 md:h-5 text-amber-300" />
                <span className="text-sm md:text-base">Group Discounts</span>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowDetails(!showDetails)}
            className="w-full md:w-auto group bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-6 py-3 md:px-8 md:py-4 rounded-2xl font-bold text-base md:text-lg flex items-center justify-center gap-3 transition-all duration-300 shadow-xl hover:shadow-2xl"
          >
            <ChevronDown 
              size={20}
              className={`transition-transform duration-300 ${showDetails ? 'rotate-180' : ''}`}
            />
            {showDetails ? 'Hide Details' : 'Explore Adventure'}
          </motion.button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 md:py-8 -mt-4 md:-mt-8">
        {/* Quick Highlights */}
        <motion.div
          {...fadeInUp}
          className="bg-white rounded-2xl md:rounded-3xl shadow-xl md:shadow-2xl p-4 md:p-6 mb-6 md:mb-8 border border-emerald-100"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4">
            {highlights.map((item, index) => (
              <div key={index} className="flex items-center gap-2 p-3 bg-emerald-50 rounded-xl">
                <CheckCircle size={16} className="md:w-5 md:h-5 text-emerald-600 flex-shrink-0" />
                <span className="text-xs md:text-sm font-medium text-gray-700 line-clamp-2">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Booking Card */}
        <motion.div
          {...scaleIn}
          className="bg-gradient-to-br from-white to-emerald-50 rounded-2xl md:rounded-3xl shadow-xl md:shadow-2xl p-4 md:p-8 mb-6 md:mb-8 border-2 border-emerald-100"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 gap-4">
            <h2 className="text-xl md:text-3xl font-bold text-gray-800 flex items-center gap-3">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-2 md:p-3 rounded-xl">
                <Calendar className="text-white w-5 h-5 md:w-7 md:h-7" />
              </div>
              Book Your Adventure
            </h2>
            <div className="bg-gradient-to-r from-emerald-100 to-teal-100 px-3 py-1.5 md:px-4 md:py-2 rounded-full">
              <span className="text-emerald-800 font-semibold text-sm md:text-base">⭐ Best Price Guaranteed</span>
            </div>
          </div>
          
          <div className="space-y-6 md:space-y-0 md:grid md:grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Date Picker */}
            <div className="space-y-3 md:space-y-0">
              <label className="block text-sm font-semibold text-gray-700">
                Check-in Date
              </label>
              
              {/* Custom Date Selector Button */}
              <div className="relative" ref={dateContainerRef}>
                <button
                  type="button"
                  onClick={() => setShowDatePicker(!showDatePicker)}
                  className="w-full px-4 py-3 md:px-5 md:py-4 border-2 border-emerald-200 rounded-xl md:rounded-2xl focus:border-emerald-500 bg-white shadow-sm text-left flex items-center justify-between cursor-pointer hover:bg-emerald-50 transition-colors"
                >
                  <span className={`${selectedDate ? 'text-gray-800' : 'text-gray-500'} text-sm md:text-base`}>
                    {formatDate(selectedDate)}
                  </span>
                  <CalendarDays className="text-emerald-500 w-5 h-5" />
                </button>

                {/* Custom Date Picker Popup */}
                <AnimatePresence>
                  {showDatePicker && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="absolute top-full mt-2 left-0 right-0 bg-white rounded-xl md:rounded-2xl shadow-2xl border border-emerald-200 p-4 z-50"
                    >
                      <div className="flex justify-between items-center mb-4">
                        <h4 className="font-bold text-gray-800 text-sm md:text-base">Select Check-in Date</h4>
                        <button
                          onClick={() => setShowDatePicker(false)}
                          className="p-1 hover:bg-gray-100 rounded-full"
                        >
                          <X size={20} />
                        </button>
                      </div>
                      
                      {/* Quick Date Options */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
                        {quickDateOptions.map((option) => (
                          <button
                            key={option.label}
                            onClick={() => {
                              setSelectedDate(option.getDate());
                              setShowDatePicker(false);
                            }}
                            className="p-2 md:p-3 bg-emerald-50 hover:bg-emerald-100 rounded-lg text-xs md:text-sm font-medium transition-colors text-left"
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>

                      {/* Month Navigation */}
                      <div className="flex items-center justify-between mb-3">
                        <button
                          onClick={goToPreviousMonth}
                          className="p-2 hover:bg-gray-100 rounded-lg"
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <h5 className="font-semibold text-gray-800">
                          {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                        </h5>
                        <button
                          onClick={goToNextMonth}
                          className="p-2 hover:bg-gray-100 rounded-lg"
                        >
                          <ChevronRight size={20} />
                        </button>
                      </div>

                      {/* Date Picker Grid */}
                      <div className="grid grid-cols-7 gap-1 mb-2">
                        {daysOfWeek.map((day) => (
                          <div key={day} className="text-center text-xs font-semibold text-gray-500 py-2">
                            {day}
                          </div>
                        ))}
                        {generateDaysForMonth().map((day, index) => {
                          const isSelected = selectedDate === day.dateString;
                          const isToday = day.date.toDateString() === today.toDateString();
                          
                          return (
                            <button
                              key={index}
                              onClick={() => {
                                if (!day.isDisabled && day.isCurrentMonth) {
                                  setSelectedDate(day.dateString);
                                  setShowDatePicker(false);
                                }
                              }}
                              disabled={day.isDisabled}
                              className={`
                                p-1 md:p-2 text-xs md:text-sm rounded-lg transition-all
                                ${day.isDisabled
                                  ? 'text-gray-400 cursor-not-allowed'
                                  : day.isCurrentMonth
                                  ? isSelected
                                    ? 'bg-emerald-600 text-white'
                                    : isToday
                                    ? 'bg-emerald-100 text-emerald-800 font-bold'
                                    : day.isWeekend
                                    ? 'text-amber-700 hover:bg-amber-50'
                                    : day.isWeekday
                                    ? 'text-gray-700 hover:bg-gray-100'
                                    : 'text-gray-700 hover:bg-gray-100'
                                  : 'text-gray-300 hover:bg-gray-50'
                                }
                              `}
                            >
                              <div>{day.date.getDate()}</div>
                              {day.isCurrentMonth && !day.isWeekend && !day.isDisabled && (
                                <div className="text-[8px] md:text-[10px] text-green-600">-10%</div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                      
                      <div className="text-xs text-gray-500 mt-2 flex items-center">
                        <CheckCircle className="inline mr-1" size={12} />
                        Book 4+ days in advance on weekdays for 10% discount
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
            
            {/* Guests Counter */}
            <div className="space-y-3 md:space-y-0">
              <label className="block text-sm font-semibold text-gray-700">
                Number of Guests
              </label>
              <div className="flex items-center justify-between bg-white border-2 border-emerald-200 rounded-xl md:rounded-2xl p-3 md:p-4 shadow-sm">
                <button
                  type="button"
                  onClick={() => setGuests(prev => Math.max(1, prev - 1))}
                  className="w-10 h-10 md:w-12 md:h-12 cursor-pointer rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center hover:bg-emerald-200 transition-colors text-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={guests <= 1}
                >
                  −
                </button>
                <div className="text-center">
                  <div className="text-2xl md:text-4xl font-bold text-gray-800">{guests}</div>
                  <div className="text-xs md:text-sm text-gray-500">
                    {guests === 1 ? 'Guest' : 'Guests'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setGuests(prev => prev + 1)}
                  className="w-10 h-10 md:w-12 md:h-12 cursor-pointer rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center hover:bg-emerald-200 transition-colors text-xl font-bold"
                >
                  +
                </button>
              </div>
            </div>
            
            {/* Price Summary */}
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-4 md:p-6 rounded-xl md:rounded-2xl shadow-lg">
              <div className="text-xs md:text-sm opacity-90">Total Amount</div>
              <div className="text-2xl md:text-4xl font-bold mb-2">₹{totalPrice.toLocaleString()}</div>
              
              {selectedDate && new Date(selectedDate).getDay() >= 1 && 
               new Date(selectedDate).getDay() <= 4 && (
                <div className="flex items-start gap-2 bg-white/20 p-2 md:p-3 rounded-xl mt-3">
                  <CheckCircle size={16} className="md:w-5 md:h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-sm md:text-base">Weekday Discount Applied!</div>
                    <div className="text-xs md:text-sm opacity-90">Save 10% on Monday-Thursday</div>
                  </div>
                </div>
              )}
              
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => {
                  if (!selectedDate) {
                    alert('Please select a check-in date');
                    return;
                  }
                  toast.success(`Booking confirmed for ${formatDate(selectedDate)} for ${guests} guest${guests > 1 ? 's' : ''}! Total: ₹${totalPrice}`);
                }}
                className="w-full mt-4 md:mt-6 cursor-pointer bg-white text-emerald-700 py-3 md:py-4 rounded-lg md:rounded-xl font-bold text-sm md:text-lg hover:bg-emerald-50 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!selectedDate}
              >
                {selectedDate ? 'Book Now & Pay Later' : 'Select Date First'}
              </motion.button>
            </div>
          </div>
          
          {/* Date Info Note */}
          <div className="mt-4 md:mt-6 p-3 md:p-4 bg-amber-50 rounded-lg md:rounded-xl border border-amber-200">
            <div className="flex items-start gap-3">
              <AlertCircle size={16} className="md:w-5 md:h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs md:text-sm text-amber-800">
                  <span className="font-semibold">Note:</span> Book 4+ days in advance on weekdays (Mon-Thu) to get 10% discount. 
                  Weekend rates are standard. Date changes allowed based on availability.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Details Section */}
        <AnimatePresence>
          {showDetails && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-6 md:space-y-8 overflow-hidden"
            >
              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 border-2 border-emerald-100 hover:border-emerald-300 transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-3 md:p-4 rounded-lg md:rounded-xl w-fit mb-3 md:mb-4">
                      {React.cloneElement(feature.icon, { 
                        size: 20, 
                        className: "w-5 h-5 md:w-6 md:h-6 text-white" 
                      })}
                    </div>
                    <h4 className="font-bold text-gray-800 mb-2 text-base md:text-lg">{feature.title}</h4>
                    <p className="text-gray-600 text-xs md:text-sm">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>

              {/* Activities */}
              <motion.div
                {...fadeInUp}
                className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl md:rounded-3xl p-4 md:p-8 shadow-xl md:shadow-2xl"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 gap-4">
                  <h3 className="text-xl md:text-3xl font-bold">Adventure Activities</h3>
                  <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-bold">
                    Coupon System
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                  {activityCategories.map((category, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -4 }}
                      className="bg-gray-800/50 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 border border-gray-700 hover:border-emerald-500 transition-all duration-300"
                    >
                      <div className={`${category.color} text-white px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-bold mb-3 md:mb-4 inline-flex items-center`}>
                        {category.icon}
                        {category.title}
                      </div>
                      <ul className="space-y-2 md:space-y-3">
                        {category.items.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-2 md:gap-3 text-gray-300 hover:text-white transition-colors">
                            <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-emerald-500 rounded-full flex-shrink-0"></div>
                            <span className="text-xs md:text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Policies */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {/* Offers */}
                <motion.div
                  {...scaleIn}
                  className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl md:rounded-3xl p-4 md:p-8 border-2 border-emerald-200"
                >
                  <div className="flex items-center gap-3 mb-4 md:mb-6">
                    <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-2 md:p-3 rounded-lg md:rounded-xl">
                      <Star className="text-white w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <h3 className="text-lg md:text-2xl font-bold text-emerald-900">Special Offers</h3>
                  </div>
                  
                  <div className="bg-white rounded-lg md:rounded-2xl p-4 md:p-6 shadow-md">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 md:mb-4 gap-2">
                      <div>
                        <div className="font-bold text-gray-800 text-base md:text-lg">Weekday Wonder</div>
                        <div className="text-emerald-600 text-xs md:text-sm">Monday - Thursday</div>
                      </div>
                      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1.5 md:px-4 md:py-2 rounded-full text-sm md:text-lg font-bold">
                        10% OFF
                      </div>
                    </div>
                    <p className="text-gray-600 mb-3 md:mb-4 text-xs md:text-sm">
                      Book 4 days in advance on weekdays to unlock exclusive 10% discount. Perfect for early planners!
                    </p>
                    <div className="flex items-center gap-2 text-emerald-700 font-medium text-xs md:text-sm">
                      <Calendar size={16} />
                      <span>Valid on all weekdays</span>
                    </div>
                  </div>
                </motion.div>

                {/* Cancellation Policy */}
                <motion.div
                  {...scaleIn}
                  className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl md:rounded-3xl p-4 md:p-8 border-2 border-rose-200"
                >
                  <div className="flex items-center gap-3 mb-4 md:mb-6">
                    <div className="bg-gradient-to-r from-rose-500 to-pink-500 p-2 md:p-3 rounded-lg md:rounded-xl">
                      <AlertCircle className="text-white w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <h3 className="text-lg md:text-2xl font-bold text-rose-900">Cancellation Policy</h3>
                  </div>
                  
                  <div className="space-y-3 md:space-y-4">
                    {[
                      { days: '10+ days before', refund: '100% refund', color: 'text-green-600', bg: 'bg-green-100' },
                      { days: '48 hours to 10 days', refund: '25% deduction', color: 'text-amber-600', bg: 'bg-amber-100' },
                      { days: 'Less than 48 hours', refund: 'No refund', color: 'text-rose-600', bg: 'bg-rose-100' }
                    ].map((policy, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex flex-col md:flex-row md:items-center justify-between bg-white p-3 md:p-5 rounded-lg md:rounded-2xl shadow-sm"
                      >
                        <div className="flex items-center gap-3 md:gap-4 mb-2 md:mb-0">
                          <div className={`${policy.bg} p-2 md:p-3 rounded-lg`}>
                            <Clock size={16} className="md:w-5 md:h-5" classNameString={policy.color} />
                          </div>
                          <div>
                            <div className="font-semibold text-gray-800 text-sm md:text-base">{policy.days}</div>
                            <div className="text-xs text-gray-500">Cancellation window</div>
                          </div>
                        </div>
                        <div className={`font-bold text-base md:text-lg ${policy.color}`}>
                          {policy.refund}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Important Info */}
              <motion.div
                {...fadeInUp}
                className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl md:rounded-3xl p-4 md:p-8 border-2 border-amber-200"
              >
                <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-4 md:mb-6 flex items-center gap-2 md:gap-3">
                  <AlertCircle className="text-amber-600 w-5 h-5 md:w-7 md:h-7" />
                  Important Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                  <div className="bg-white p-4 md:p-6 rounded-lg md:rounded-2xl shadow-sm">
                    <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
                      <div className="bg-emerald-100 p-2 md:p-3 rounded-lg">
                        <Shield className="text-emerald-600 w-4 h-4 md:w-5 md:h-5" />
                      </div>
                      <h4 className="font-bold text-gray-800 text-sm md:text-base">ID Requirements</h4>
                    </div>
                    <p className="text-gray-600 text-xs md:text-sm">
                      Valid Indian Govt ID mandatory (Aadhar, PAN, DL, Voter ID, Passport). Original documents required.
                    </p>
                  </div>
                  
                  <div className="bg-white p-4 md:p-6 rounded-lg md:rounded-2xl shadow-sm">
                    <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
                      <div className="bg-blue-100 p-2 md:p-3 rounded-lg">
                        <Users className="text-blue-600 w-4 h-4 md:w-5 md:h-5" />
                      </div>
                      <h4 className="font-bold text-gray-800 text-sm md:text-base">Age Policy</h4>
                    </div>
                    <p className="text-gray-600 text-xs md:text-sm">
                      Minimum age 21 for booking. Not suitable for children under 12, elderly, infants, or sick individuals.
                    </p>
                  </div>
                  
                  <div className="bg-white p-4 md:p-6 rounded-lg md:rounded-2xl shadow-sm">
                    <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
                      <div className="bg-purple-100 p-2 md:p-3 rounded-lg">
                        <Wine className="text-purple-600 w-4 h-4 md:w-5 md:h-5" />
                      </div>
                      <h4 className="font-bold text-gray-800 text-sm md:text-base">Alcohol Policy</h4>
                    </div>
                    <p className="text-gray-600 text-xs md:text-sm">
                      Drink responsibly. Liquor served only to 21+. Outside beverages strictly prohibited.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Contact & Support */}
        <motion.div
          {...fadeInUp}
          className="mt-8 md:mt-12"
        >
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl md:rounded-3xl p-4 md:p-8 shadow-xl md:shadow-2xl">
            <div className="text-center mb-6 md:mb-8">
              <h3 className="text-xl md:text-3xl font-bold mb-2 md:mb-3">Need Help?</h3>
              <p className="text-emerald-100 text-sm md:text-base">Our team is here to assist you 24/7</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
              <div className="bg-white/10 backdrop-blur-sm p-4 md:p-6 rounded-lg md:rounded-2xl border border-white/20">
                <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                  <div className="bg-white p-2 md:p-3 rounded-lg md:rounded-xl">
                    <Phone className="text-emerald-600 w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div>
                    <div className="text-xs md:text-sm text-emerald-200">Call Us Anytime</div>
                    <div className="text-lg md:text-2xl font-bold">+91 8550000366</div>
                  </div>
                </div>
                <p className="text-emerald-100 text-xs md:text-sm">
                  Available 24/7 for bookings, queries, and support
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-4 md:p-6 rounded-lg md:rounded-2xl border border-white/20">
                <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                  <div className="bg-white p-2 md:p-3 rounded-lg md:rounded-xl">
                    <Mail className="text-emerald-600 w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div>
                    <div className="text-xs md:text-sm text-emerald-200">Email Support</div>
                    <div className="text-base md:text-xl font-bold">info@chilipili.com</div>
                  </div>
                </div>
                <p className="text-emerald-100 text-xs md:text-sm">
                  Response within 2 hours. We're here to help!
                </p>
              </div>
            </div>
            
            <div className="mt-6 md:mt-8 text-center">
              <button className="bg-white cursor-pointer text-emerald-700 px-6 py-2 md:px-8 md:py-3 rounded-lg md:rounded-xl font-bold hover:bg-emerald-50 transition-colors text-sm md:text-base">
                📍 Get Directions
              </button>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-4 right-4 md:bottom-8 md:right-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 md:p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 z-40"
        aria-label="Back to top"
      >
        <ChevronUp className="w-5 h-5 md:w-6 md:h-6" />
      </motion.button>

      {/* Footer */}
      <div className="mt-12 md:mt-16">
        <Footer />
      </div>
    </div>
  );
};

export default Camping;