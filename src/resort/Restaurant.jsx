import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { 
  Coffee, 
  Clock, 
  Users, 
  Utensils,
  Wine,
  ChefHat,
  Star,
  MapPin,
  Phone,
  Sparkles,
  Thermometer,
  Sunset,
  Waves,
  Flame,
  Droplets,
  IceCream,
  Soup,
  Beer,
  GlassWater,
  Martini,
  Cigarette,
  FlaskConical,
  ChevronUp
} from 'lucide-react';
import Footer from '../components/Footer';

const Restaurant = () => {
  const [activeTab, setActiveTab] = useState('restaurant');
  const contentRef = useRef(null);
  const tabIndicatorRef = useRef(null);
  const cardsRef = useRef([]);

  const coffeeShops = [
    {
      id: 1,
      name: "A RUSTIC CAFE",
      type: "Coffee Shop",
      covers: 80,
      hours: "24 hrs",
      icon: Coffee,
      description: "Open round the clock for your coffee cravings",
      color: "from-amber-700 to-amber-900",
      bgColor: "bg-gradient-to-br from-amber-50/10 to-amber-900/20",
      features: ["24/7 Service", "Artisanal Coffee", "Comfort Seating"],
      special: "All-day dining available"
    },
    {
      id: 2,
      name: "HALL OF PILLARS",
      type: "Coffee Shop",
      covers: 60,
      hours: "9am to 11pm",
      icon: Thermometer,
      description: "Elegant setting with majestic pillar architecture",
      color: "from-stone-700 to-stone-900",
      bgColor: "bg-gradient-to-br from-stone-50/10 to-stone-900/20",
      features: ["Grand Architecture", "Premium Coffee", "Spacious"],
      special: "Perfect for meetings"
    },
    {
      id: 3,
      name: "A BBQ RESTAURANT",
      type: "Coffee Shop",
      covers: 80,
      hours: "1 pm to 3 pm / 7pm to 8pm",
      icon: Flame,
      description: "Smoky flavors and grilled delights",
      color: "from-red-700 to-orange-900",
      bgColor: "bg-gradient-to-br from-red-50/10 to-orange-900/20",
      features: ["Live BBQ", "Grilled Specialties", "Outdoor Seating"],
      special: "Two service sessions daily"
    },
    {
      id: 4,
      name: "A LAKESIDE CAFE",
      type: "Coffee Shop",
      covers: 120,
      hours: "1 pm to 3 pm / 4 pm to 6 pm",
      icon: Waves,
      description: "Tranquil views overlooking the serene lake",
      color: "from-blue-700 to-teal-900",
      bgColor: "bg-gradient-to-br from-blue-50/10 to-teal-900/20",
      features: ["Lake View", "Afternoon Tea", "Waterfront Dining"],
      special: "Dual afternoon sessions"
    },
    {
      id: 5,
      name: "COMPLIMENTARY DRINKS",
      type: "Coffee Shop",
      covers: 70,
      hours: "9 am to 6 pm",
      icon: Droplets,
      description: "Enjoy complimentary beverages with your meal",
      color: "from-emerald-700 to-green-900",
      bgColor: "bg-gradient-to-br from-emerald-50/10 to-green-900/20",
      features: ["Free Drinks", "Buffet Style", "Daytime Service"],
      special: "Buffet available"
    },
    {
      id: 6,
      name: "A POOLSIDE BAR",
      type: "Coffee Shop",
      covers: 80,
      hours: "7 pm to 9 pm",
      icon: Sunset,
      description: "Relax by the pool with refreshing drinks",
      color: "from-cyan-700 to-blue-900",
      bgColor: "bg-gradient-to-br from-cyan-50/10 to-blue-900/20",
      features: ["Pool View", "Evening Service", "Cocktail Bar"],
      special: "Evening buffet service"
    }
  ];

  const menuData = [
    {
      title: "Main Course",
      icon: Utensils,
      items: [
        { name: "Chicken Tikka Masala", price: "₹360" },
        { name: "Paneer Butter Masala", price: "₹300" },
        { name: "Grilled Chicken Breast", price: "₹360" },
      ],
    },
    {
      title: "Breakfast",
      icon: Coffee,
      items: [
        { name: "Bread Plain / Toast", price: "₹50" },
        { name: "Assorted Cut Fruits", price: "₹110" },
        { name: "Idli / Vada", price: "₹120" },
      ],
    },
    {
      title: "Soups",
      icon: Soup,
      items: [
        { name: "Tomato Soup", price: "₹225" },
        { name: "Veg Manchow Soup", price: "₹236" },
        { name: "Sweet Corn Soup", price: "₹210" },
      ],
    },
    {
      title: "Desserts",
      icon: IceCream,
      items: [
        { name: "Gulab Jamun", price: "₹236" },
        { name: "Rasmalai", price: "₹236" },
        { name: "Fruit Salad with Ice Cream", price: "₹170" },
      ],
    },
    {
      title: "Hot Appetisers",
      icon: Flame,
      items: [
        { name: "Hara Bhara Kebab", price: "₹260" },
        { name: "Chilli Baby Corn", price: "₹354" },
        { name: "Mushroom Salt & Pepper", price: "₹354" },
      ],
    },
  ];

  const barMenuData = [
    {
      title: "Liqueur",
      icon: GlassWater,
      items: [
        { name: "Baileys Irish Cream 30 ml", price: "₹630" },
        { name: "Camino Real Blanc 30 ml", price: "₹400" },
        { name: "Real Juice Cranberry (1 Ltr)", price: "₹260" },
        { name: "Real Juice Pineapple (1 Ltr)", price: "₹260" },
      ],
    },
    {
      title: "Soft Drinks",
      icon: Coffee,
      items: [
        { name: "Tonic Water", price: "₹130" },
        { name: "Soft Drinks (2 LTR)", price: "₹217" },
        { name: "Soda (750 ml)", price: "₹30" },
      ],
    },
    {
      title: "Rum",
      icon: FlaskConical,
      items: [
        { name: "Bacardi Superior 30 ml", price: "₹210" },
        { name: "Old Monk 30 ml", price: "₹130" },
        { name: "Bacardi Plain (750 ml)", price: "₹2100" },
      ],
    },
    {
      title: "Beer",
      icon: Beer,
      items: [
        { name: "Kingfisher Premium 330 ml", price: "₹240" },
        { name: "Budweiser Magnum 500 ml", price: "₹400" },
        { name: "Hoegaarden 330 ml", price: "₹420" },
      ],
    },
    {
      title: "Whisky",
      icon: Martini,
      items: [
        { name: "Teachers 30 ml", price: "₹300" },
        { name: "Black Dog 12 Years 30 ml", price: "₹390" },
        { name: "Johnnie Walker Black 30 ml", price: "₹600" },
        { name: "Chivas Regal 30 ml", price: "₹700" },
      ],
    },
    {
      title: "Wine",
      icon: Wine,
      items: [
        { name: "Sula Shiraz Cabernet (150 ml)", price: "₹300" },
        { name: "Sula Sauvignon Blanc (150 ml)", price: "₹350" },
        { name: "Devia Syrah Red Wine", price: "₹450" },
      ],
    },
    {
      title: "Gin",
      icon: FlaskConical,
      items: [
        { name: "Bombay Sapphire 30 ml", price: "₹400" },
      ],
    },
    {
      title: "Brandy",
      icon: Martini,
      items: [
        { name: "Mansion House 30 ml", price: "₹160" },
      ],
    },
    {
      title: "Mocktail",
      icon: GlassWater,
      items: [
        { name: "Real Juice Orange (1 LTR)", price: "₹260" },
      ],
    },
    {
      title: "Tobacco",
      icon: Cigarette,
      items: [
        { name: "Gold Flake King 10's", price: "₹329" },
      ],
    },
  ];

  const tabs = [
    { id: 'restaurant', label: 'Restaurant', icon: Utensils },
    { id: 'food', label: 'Food', icon: ChefHat },
    { id: 'bar', label: 'Bar', icon: Wine }
  ];

  useEffect(() => {
    // Animate tab indicator
    if (tabIndicatorRef.current) {
      const activeIndex = tabs.findIndex(tab => tab.id === activeTab);
      
      gsap.to(tabIndicatorRef.current, {
        x: `${activeIndex * 100}%`,
        duration: 0.3,
        ease: "power2.out"
      });
    }

    // Animate cards when tab changes
    if (activeTab === 'restaurant') {
      gsap.fromTo('.coffee-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out"
        }
      );
    } else if (activeTab === 'food') {
      gsap.fromTo('.menu-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out"
        }
      );
    } else if (activeTab === 'bar') {
      gsap.fromTo('.bar-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out"
        }
      );
    }

    // Floating animation for icons
    gsap.to('.float-icon', {
      y: -10,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

  }, [activeTab]);

  const renderRestaurantContent = () => (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
          <span className="bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">
            Coffee Shops & Dining
          </span>
        </h2>
        <p className="text-white/70 text-sm sm:text-base md:text-lg px-2">
          Discover our exquisite collection of dining experiences
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
        <div className="bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-6 border border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-xs sm:text-sm">Total Covers</p>
              <p className="text-2xl sm:text-3xl font-bold text-amber-400">490</p>
            </div>
            <Users className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-amber-400/30" />
          </div>
        </div>
        <div className="bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-6 border border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-xs sm:text-sm">Total Venues</p>
              <p className="text-2xl sm:text-3xl font-bold text-amber-400">6</p>
            </div>
            <Coffee className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-amber-400/30" />
          </div>
        </div>
        <div className="bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-6 border border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-xs sm:text-sm">24/7 Service</p>
              <p className="text-2xl sm:text-3xl font-bold text-amber-400">1</p>
            </div>
            <Clock className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-amber-400/30" />
          </div>
        </div>
      </div>

      {/* Coffee Shops Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {coffeeShops.map((shop, index) => (
          <div
            key={shop.id}
            ref={el => cardsRef.current[index] = el}
            className="coffee-card group"
          >
            <div className={`${shop.bgColor} backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/20 hover:border-white/40 transition-all duration-300 hover:transform hover:scale-[1.02] h-full flex flex-col`}>
              
              {/* Shop Header */}
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className={`p-2 sm:p-3 rounded-full bg-gradient-to-br ${shop.color}`}>
                    <shop.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white float-icon" />
                  </div>
                  <div>
                    <span className="text-xs text-white/60 uppercase tracking-wider">
                      {shop.type}
                    </span>
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-white mt-0.5 sm:mt-1">
                      {shop.name}
                    </h3>
                  </div>
                </div>
                <span className="px-2 py-0.5 sm:px-3 sm:py-1 bg-white/10 rounded-full text-xs text-white">
                  #{shop.id}
                </span>
              </div>

              {/* Description */}
              <p className="text-white/80 text-sm sm:text-base mb-4 sm:mb-6 flex-grow">
                {shop.description}
              </p>

              {/* Stats */}
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between p-2 sm:p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Users className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400" />
                    <span className="text-white/70 text-xs sm:text-sm">Covers</span>
                  </div>
                  <span className="text-lg sm:text-xl font-bold text-white">{shop.covers}</span>
                </div>

                <div className="flex items-center justify-between p-2 sm:p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400" />
                    <span className="text-white/70 text-xs sm:text-sm">Hours</span>
                  </div>
                  <span className="text-base sm:text-lg font-semibold text-amber-300">{shop.hours}</span>
                </div>

                {/* Features */}
                <div className="pt-3 sm:pt-4 border-t border-white/10">
                  <p className="text-xs sm:text-sm text-white/60 mb-1 sm:mb-2">Features:</p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {shop.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 sm:px-3 sm:py-1 bg-white/10 rounded-full text-xs text-white/90"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Special Note */}
                {shop.special && (
                  <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-gradient-to-r from-amber-500/20 to-amber-600/10 rounded-lg border border-amber-400/30">
                    <p className="text-xs sm:text-sm text-amber-300 flex items-center gap-1.5 sm:gap-2">
                      <Star className="w-3 h-3" />
                      {shop.special}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-8 sm:mt-12 bg-white/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/10">
        <h4 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
          Dining Information
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div>
            <p className="text-white/60 text-xs sm:text-sm mb-1 sm:mb-2">Covers</p>
            <p className="text-white text-xs sm:text-sm">Maximum seating capacity per venue</p>
          </div>
          <div>
            <p className="text-white/60 text-xs sm:text-sm mb-1 sm:mb-2">Operational Hours</p>
            <p className="text-white text-xs sm:text-sm">Service timings for each dining venue</p>
          </div>
          <div>
            <p className="text-white/60 text-xs sm:text-sm mb-1 sm:mb-2">Buffet Service</p>
            <p className="text-white text-xs sm:text-sm">Available at selected venues during specified hours</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderFoodContent = () => (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
          <span className="bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">
            Chilli Pilli Restaurant Menu
          </span>
        </h2>
        <p className="text-white/70 text-sm sm:text-base md:text-lg px-2">
          Exquisite culinary delights crafted with passion
        </p>
      </div>

      {/* Menu Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {menuData.map((section, index) => {
          const Icon = section.icon;
          return (
            <div
              key={index}
              className="menu-card group bg-white/5 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/20 hover:border-amber-400/50 transition-all duration-300 hover:transform hover:scale-[1.02]"
            >
              {/* Title */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <Icon className="w-5 h-5 sm:w-6 sm:h-7 text-amber-400 float-icon" />
                <h2 className="text-sm sm:text-base md:text-lg font-semibold bg-gradient-to-r from-amber-500 to-amber-600 text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-center">
                  {section.title}
                </h2>
              </div>

              {/* Items */}
              <ul className="space-y-3 sm:space-y-4">
                {section.items.map((item, i) => (
                  <li
                    key={i}
                    className="flex justify-between items-center border-b border-white/10 pb-2 sm:pb-3 last:border-none last:pb-0"
                  >
                    <span className="text-white/90 text-xs sm:text-sm md:text-base truncate pr-2">{item.name}</span>
                    <span className="font-bold text-base sm:text-lg text-amber-400 flex-shrink-0">{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Additional Info */}
      <div className="mt-8 sm:mt-12 bg-gradient-to-r from-amber-900/20 to-yellow-900/20 backdrop-blur-sm rounded-xl p-4 sm:p-6 md:p-8 border border-amber-400/30">
        <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-amber-400 mb-1 sm:mb-2">5★</div>
            <p className="text-white/80 text-xs sm:text-sm">Quality Rating</p>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-amber-400 mb-1 sm:mb-2">100+</div>
            <p className="text-white/80 text-xs sm:text-sm">Menu Items</p>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-amber-400 mb-1 sm:mb-2">24/7</div>
            <p className="text-white/80 text-xs sm:text-sm">Kitchen Service</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBarContent = () => (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
          <span className="bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">
            Chilli Pilli Bar Menu
          </span>
        </h2>
        <p className="text-white/70 text-sm sm:text-base md:text-lg px-2">
          Premium beverages and spirits selection
        </p>
      </div>

      {/* Bar Menu Grid - Full width gradient container */}
      <div className="w-full">
        {/* Bar Menu Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 relative z-10">
          {barMenuData.map((section, index) => {
            const Icon = section.icon;
            return (
              <div
                key={index}
                className="bar-card group bg-gradient-to-br from-blue-900/60 to-indigo-900/60 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-blue-400/30 hover:border-blue-300/60 transition-all duration-300 hover:transform hover:scale-[1.02]"
              >
                {/* Category Badge */}
                <div className="flex justify-center mb-4 sm:mb-6">
                  <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-3 sm:px-4 md:px-6 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-medium">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 float-icon" />
                    <span className="text-sm sm:text-base font-semibold">{section.title}</span>
                  </div>
                </div>

                {/* Items */}
                <ul className="space-y-2 sm:space-y-3">
                  {section.items.map((item, i) => (
                    <li
                      key={i}
                      className="flex justify-between items-center border-b border-blue-400/20 pb-2 sm:pb-3 last:border-none last:pb-0"
                    >
                      <span className="text-white/90 text-xs sm:text-sm truncate pr-2">{item.name}</span>
                      <span className="font-bold text-blue-300 text-sm sm:text-base flex-shrink-0">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bar Information - Enhanced gradient */}
      <div className="mt-8 sm:mt-12 bg-gradient-to-r from-blue-900/50 via-indigo-900/50 to-purple-900/50 backdrop-blur-lg rounded-xl p-4 sm:p-6 md:p-8 border border-blue-400/40">
        <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          <div className="text-center">
            <Wine className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-blue-300 mx-auto mb-2 sm:mb-4" />
            <div className="text-lg sm:text-xl md:text-2xl font-bold text-blue-300 mb-1 sm:mb-2">50+</div>
            <p className="text-white/90 text-xs sm:text-sm">Premium Drinks</p>
          </div>
          <div className="text-center">
            <GlassWater className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-blue-300 mx-auto mb-2 sm:mb-4" />
            <div className="text-lg sm:text-xl md:text-2xl font-bold text-blue-300 mb-1 sm:mb-2">10</div>
            <p className="text-white/90 text-xs sm:text-sm">Categories</p>
          </div>
          <div className="text-center">
            <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-blue-300 mx-auto mb-2 sm:mb-4" />
            <div className="text-lg sm:text-xl md:text-2xl font-bold text-blue-300 mb-1 sm:mb-2">7 PM - 2 AM</div>
            <p className="text-white/90 text-xs sm:text-sm">Bar Hours</p>
          </div>
        </div>
        <div className="mt-4 sm:mt-6 text-center">
          <p className="text-white/80 text-xs sm:text-sm">
            *All prices are inclusive of applicable taxes. Terms and conditions apply.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative rounded-lg w-full h-full my-1 min-h-screen overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/90 backdrop-blur-sm"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen px-3 sm:px-4 md:px-6 py-6 sm:py-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6">
            <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 bg-clip-text text-transparent animate-gradient-x">
              RESTAURANT
            </span>
          </h1>
          <p className="text-white/80 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-2">
            Experience world-class dining across our six unique venues
          </p>
        </div>

        {/* Tabs Navigation */}
        <div className="max-w-4xl mx-auto mb-8 sm:mb-12 relative">
          <div className="flex relative bg-white/10 backdrop-blur-sm rounded-full p-1.5 sm:p-2 border border-white/20">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[100px] sm:min-w-0 py-3 px-4 sm:py-4 sm:px-6 rounded-full text-sm sm:text-base md:text-lg font-semibold transition-all duration-300 z-10 relative ${
                  activeTab === tab.id 
                    ? 'text-white' 
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-center gap-2 sm:gap-3">
                  <tab.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="truncate">{tab.label}</span>
                </div>
              </button>
            ))}
            
            {/* Animated Indicator */}
            <div
              ref={tabIndicatorRef}
              className="absolute top-1.5 bottom-1.5 sm:top-2 sm:bottom-2 w-1/3 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full transition-transform duration-300 ease-out"
            />
          </div>
        </div>

        {/* Tab Content Container - Made wider for bar tab */}
        <div
          className={`
            mx-auto transition-all duration-300 ease-in-out
            ${activeTab === 'bar' ? 'w-full px-0' : 'max-w-7xl px-4'}
          `}
        >
          <div ref={contentRef} className="animate-fade-in">
            {activeTab === 'restaurant' && renderRestaurantContent()}
            {activeTab === 'food' && renderFoodContent()}
            {activeTab === 'bar' && renderBarContent()}
          </div>
        </div>


        {/* Contact Footer */}
        <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-white/80 text-center sm:text-left">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 flex-shrink-0" />
              <span className="text-xs sm:text-sm">Chili pili Resort, Survey 979/5, 987/4, 987/5, Krishnagiri District, Tamilnadu</span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 text-white/80">
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 flex-shrink-0" />
              <span className="text-sm sm:text-base">Reservations: 8550000366</span>
            </div>
            <button className="px-6 sm:px-8 py-2.5 sm:py-3 bg-gradient-to-r cursor-pointer from-amber-500 to-amber-600 text-white font-semibold rounded-full hover:from-amber-600 hover:to-amber-700 transform hover:scale-105 active:scale-95 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto">
              Make Reservation
            </button>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(window.innerWidth < 640 ? 8 : 15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-[1px] sm:w-[2px] h-[1px] sm:h-[2px] bg-amber-400/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Back to Top Button - Smaller on mobile */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 bg-gradient-to-r cursor-pointer from-blue-600 to-purple-600 text-white p-2.5 sm:p-3 md:p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 active:scale-95 transition-all duration-300 z-40 animate-pulse-glow"
        aria-label="Back to top"
      >
        <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
      </button>

        {/* Footer */}
        <div className='mt-12 sm:mt-16'>
          <Footer />
        </div>
        
        {/* Add custom CSS for animations */}
        <style jsx>{`
          @keyframes gradient-x {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
          .animate-gradient-x {
            animation: gradient-x 3s ease infinite;
            background-size: 200% 200%;
          }
          
          @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .animate-fade-in {
            animation: fade-in 0.5s ease-out;
          }
          
          @keyframes pulse-glow {
            0%, 100% { box-shadow: 0 0 15px rgba(99, 102, 241, 0.5); }
            50% { box-shadow: 0 0 30px rgba(99, 102, 241, 0.8); }
          }
          .animate-pulse-glow {
            animation: pulse-glow 2s ease-in-out infinite;
          }
        `}</style>
    </div>
  );
};

export default Restaurant;