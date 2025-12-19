import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocation } from 'react-router-dom';
import {
  Calendar,
  IdCard,
  CreditCard,
  UtensilsCrossed,
  Dumbbell,
  Waves,
  Volume2,
  Car,
  Swords,
  Tag,
  XCircle,
  Clock,
  Home,
  Camera,
  Star,
  Coffee,
  Wifi,
  Tv,
  Bell,
  Utensils,
  Thermometer,
  Trees,
  Shield,
  AlertCircle,
  UserCheck,
  Wine,
  Gamepad2,
  Droplet,
  Target,
  Zap,
  Gift,
  Filter,
  ChevronRight,
  Sparkles,
  Mountain,
  Castle,
  Tent,
  ChevronUp,
  ChevronDown
} from 'lucide-react';
import Footer from '../components/Footer';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const AccomodationDetails = () => {
  const location = useLocation();
  const [openAccommodation, setOpenAccommodation] = useState(null);
  const [isClient, setIsClient] = useState(false);
  const sectionRefs = useRef([]);
  const accordionRefs = useRef([]);

  // Get the accommodation data passed from navigation
  const passedAccommodation = location.state || null;

  // Set client-side flag
  useEffect(() => {
    setIsClient(true);
    
    // If accommodation was passed from navigation, open that one
    if (passedAccommodation) {
      // Map the accommodation name to the accordion ID
      const accId = getAccordionId(passedAccommodation.name);
      setOpenAccommodation(accId);
    } else {
      // Default to first accommodation if none passed
      setOpenAccommodation('luxury-heritage-cottage');
    }
  }, [passedAccommodation]);

  // Animation for accordion opening/closing
  useEffect(() => {
    if (!isClient || !openAccommodation) return;

    accordionRefs.current.forEach((ref, index) => {
      if (ref) {
        const acc = allAccommodations[index];
        if (acc.id === openAccommodation) {
          gsap.to(ref, {
            height: 'auto',
            opacity: 1,
            duration: 0.5,
            ease: "power2.out"
          });
        } else {
          gsap.to(ref, {
            height: 0,
            opacity: 0,
            duration: 0.3,
            ease: "power2.inOut"
          });
        }
      }
    });
  }, [openAccommodation, isClient]);

  // Animation for sections
  useEffect(() => {
    if (!isClient || !openAccommodation) return;

    sectionRefs.current.forEach((section, index) => {
      if (section) {
        gsap.fromTo(
          section,
          {
            y: 20,
            opacity: 0
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: index * 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [isClient, openAccommodation]);

  const DetailItem = ({ icon, text }) => (
    <div className="flex items-center gap-3 p-3 hover:bg-amber-50 rounded-lg transition-colors group">
      <div className="text-amber-600 group-hover:scale-110 transition-transform">{icon}</div>
      <span className="text-gray-700 group-hover:text-amber-800 transition-colors">{text}</span>
    </div>
  );

  // Map accommodation names to accordion IDs
  const getAccordionId = (name) => {
    const nameMap = {
      'LUXURY HERITAGE COTTAGE': 'luxury-heritage-cottage',
      'DELUXE HOT TUB': 'deluxe-hot-tub',
      'PREMIUM HOT TUB': 'premium-hot-tub',
      'PRIVATE POOL COTTAGE': 'private-pool-cottage',
      'WOODEN LOG COTTAGE': 'wooden-log-cottage',
      'DELUXE COTTAGE': 'deluxe-cottage',
      'WOODEN HUT': 'wooden-hut',
      'PREMIUM BAMBOO COTTAGE': 'premium-bamboo-cottage',
      'ROYAL COTTAGE': 'royal-cottage',
      'STILT COTTAGE': 'stilt-cottage',
      'HERITAGE FAMILY COTTAGE': 'heritage-family-cottage'
    };
    return nameMap[name] || 'luxury-heritage-cottage';
  };

  // All 11 accommodations with their specific details
  const allAccommodations = [
    {
      id: 'luxury-heritage-cottage',
      name: 'LUXURY HERITAGE COTTAGE',
      icon: <Castle className="w-6 h-6" />,
      startingPrice: '₹ 18,490',
      description: 'Experience royal heritage with modern luxury',
      color: 'purple',
      features: ['Hot Tub', 'Private Garden', 'King Bed', 'Fireplace', 'Private Pool', 'Butler Service'],
      sections: [
        {
          id: 'title',
          icon: <Castle className="w-6 h-6" />,
          title: "LUXURY HERITAGE COTTAGE",
          content: (
            <div className="flex flex-col items-center justify-center py-8">
              <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mb-6 shadow-lg">
                <Castle className="w-16 h-16 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-purple-900 text-center">
                Royal Heritage Experience
              </h3>
              <p className="text-gray-600 mt-2 text-center max-w-md">
                Experience traditional royal heritage with modern luxury amenities in our exclusive heritage cottage
              </p>
            </div>
          ),
          bgColor: "bg-gradient-to-br from-purple-50 to-pink-100"
        },
        {
          id: 'amenities',
          icon: <Star className="w-6 h-6" />,
          title: "AMENITIES & BOOKING",
          content: (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row items-center justify-between bg-white p-6 rounded-xl shadow-md">
                <div className="mb-4 md:mb-0">
                  <span className="text-4xl font-bold text-purple-700 block">Starting at ₹ 18,490*</span>
                  <span className="text-gray-600 text-sm">Per night, taxes extra</span>
                </div>
                <button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 py-4 rounded-xl font-bold transition-all transform hover:scale-105 hover:shadow-lg shadow-md">
                  BOOK LUXURY HERITAGE COTTAGE
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="space-y-4">
                  <DetailItem icon={<Clock className="w-5 h-5" />} text="Check In/Out: 12:30pm - 11am" />
                  <DetailItem icon={<UtensilsCrossed className="w-5 h-5" />} text="Complimentary Welcome mocktail: Yes" />
                  <DetailItem icon={<Swords className="w-5 h-5" />} text="Adventure Coupons: 12 / Per Adult" />
                  <DetailItem icon={<Thermometer className="w-5 h-5" />} text="Airconditioning: Yes" />
                  <DetailItem icon={<Coffee className="w-5 h-5" />} text="Tea Maker: Yes" />
                  <DetailItem icon={<Waves className="w-5 h-5" />} text="Grand Pool Access: Yes" />
                </div>
                <div className="space-y-4">
                  <DetailItem icon={<Home className="w-5 h-5" />} text="Occupancy: 2 Adults" />
                  <DetailItem icon={<Wifi className="w-5 h-5" />} text="Connectivity: Yes" />
                  <DetailItem icon={<Tv className="w-5 h-5" />} text="Television: Yes" />
                  <DetailItem icon={<Bell className="w-5 h-5" />} text="Room Service: 24 hrs" />
                  <DetailItem icon={<Utensils className="w-5 h-5" />} text="Complimentary Breakfast: Yes" />
                  <DetailItem icon={<Star className="w-5 h-5" />} text="Special Features: Private heated pool and Hot Tub" />
                </div>
              </div>
            </div>
          ),
          bgColor: "bg-gradient-to-br from-emerald-50 to-green-100"
        }
      ]
    },
    {
      id: 'deluxe-hot-tub',
      name: 'DELUXE HOT TUB',
      icon: <Droplet className="w-6 h-6" />,
      startingPrice: '₹ 9,990',
      description: 'Relax in your private hot tub under the stars',
      color: 'blue',
      features: ['Hot Tub', 'Mountain View', 'Jacuzzi', 'Balcony'],
      sections: [
        {
          id: 'title',
          icon: <Droplet className="w-6 h-6" />,
          title: "DELUXE HOT TUB",
          content: (
            <div className="flex flex-col items-center justify-center py-8">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mb-6 shadow-lg">
                <Droplet className="w-16 h-16 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 text-center">
                Premium Hot Tub Experience
              </h3>
              <p className="text-gray-600 mt-2 text-center max-w-md">
                Relax in your private hot tub with premium amenities and scenic views
              </p>
            </div>
          ),
          bgColor: "bg-gradient-to-br from-blue-50 to-cyan-100"
        },
        {
          id: 'amenities',
          icon: <Star className="w-6 h-6" />,
          title: "AMENITIES & BOOKING",
          content: (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row items-center justify-between bg-white p-6 rounded-xl shadow-md">
                <div className="mb-4 md:mb-0">
                  <span className="text-4xl font-bold text-blue-700 block">Starting at ₹ 9,990*</span>
                  <span className="text-gray-600 text-sm">Per night, taxes extra</span>
                </div>
                <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-bold transition-all transform hover:scale-105 hover:shadow-lg shadow-md">
                  BOOK DELUXE HOT TUB
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="space-y-4">
                  <DetailItem icon={<Clock className="w-5 h-5" />} text="Check In/Out: 1:00pm - 11:00am" />
                  <DetailItem icon={<UtensilsCrossed className="w-5 h-5" />} text="Complimentary Welcome drink: Yes" />
                  <DetailItem icon={<Swords className="w-5 h-5" />} text="Adventure Coupons: 8 / Per Adult" />
                  <DetailItem icon={<Thermometer className="w-5 h-5" />} text="Airconditioning: Yes" />
                  <DetailItem icon={<Coffee className="w-5 h-5" />} text="Coffee Maker: Yes" />
                  <DetailItem icon={<Droplet className="w-5 h-5" />} text="Private Hot Tub: Yes" />
                </div>
                <div className="space-y-4">
                  <DetailItem icon={<Home className="w-5 h-5" />} text="Occupancy: 2 Adults" />
                  <DetailItem icon={<Wifi className="w-5 h-5" />} text="High-Speed WiFi: Yes" />
                  <DetailItem icon={<Tv className="w-5 h-5" />} text="Smart TV: Yes" />
                  <DetailItem icon={<Bell className="w-5 h-5" />} text="Room Service: 24 hrs" />
                  <DetailItem icon={<Utensils className="w-5 h-5" />} text="Complimentary Breakfast: Yes" />
                  <DetailItem icon={<Star className="w-5 h-5" />} text="Special Features: Private hot tub, Mountain view" />
                </div>
              </div>
            </div>
          ),
          bgColor: "bg-gradient-to-br from-cyan-50 to-blue-100"
        }
      ]
    },
    // Add similar objects for all 11 accommodations...
    // For brevity, I'll show the structure for a few more
    {
      id: 'premium-hot-tub',
      name: 'PREMIUM HOT TUB',
      icon: <Thermometer className="w-6 h-6" />,
      startingPrice: '₹ 10,490',
      description: 'Premium hot tub experience with luxury amenities',
      color: 'green',
      features: ['Hot Tub', 'Sauna', 'Mini Bar', 'Room Service'],
      sections: [
        {
          id: 'title',
          icon: <Thermometer className="w-6 h-6" />,
          title: "PREMIUM HOT TUB",
          content: (
            <div className="flex flex-col items-center justify-center py-8">
              <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mb-6 shadow-lg">
                <Thermometer className="w-16 h-16 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-green-900 text-center">
                Premium Hot Tub Experience
              </h3>
              <p className="text-gray-600 mt-2 text-center max-w-md">
                Premium hot tub experience with luxury amenities and exceptional service
              </p>
            </div>
          ),
          bgColor: "bg-gradient-to-br from-green-50 to-emerald-100"
        },
        {
          id: 'amenities',
          icon: <Star className="w-6 h-6" />,
          title: "AMENITIES & BOOKING",
          content: (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row items-center justify-between bg-white p-6 rounded-xl shadow-md">
                <div className="mb-4 md:mb-0">
                  <span className="text-4xl font-bold text-green-700 block">Starting at ₹ 10,490*</span>
                  <span className="text-gray-600 text-sm">Per night, taxes extra</span>
                </div>
                <button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-4 rounded-xl font-bold transition-all transform hover:scale-105 hover:shadow-lg shadow-md">
                  BOOK PREMIUM HOT TUB
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="space-y-4">
                  <DetailItem icon={<Clock className="w-5 h-5" />} text="Check In/Out: 12:30pm - 11am" />
                  <DetailItem icon={<UtensilsCrossed className="w-5 h-5" />} text="Premium Welcome Package: Yes" />
                  <DetailItem icon={<Swords className="w-5 h-5" />} text="Adventure Coupons: 10 / Per Adult" />
                  <DetailItem icon={<Thermometer className="w-5 h-5" />} text="Airconditioning: Yes" />
                  <DetailItem icon={<Coffee className="w-5 h-5" />} text="Espresso Machine: Yes" />
                  <DetailItem icon={<Droplet className="w-5 h-5" />} text="Premium Hot Tub: Yes" />
                </div>
                <div className="space-y-4">
                  <DetailItem icon={<Home className="w-5 h-5" />} text="Occupancy: 2 Adults" />
                  <DetailItem icon={<Wifi className="w-5 h-5" />} text="High-Speed WiFi: Yes" />
                  <DetailItem icon={<Tv className="w-5 h-5" />} text="Smart TV: Yes" />
                  <DetailItem icon={<Bell className="w-5 h-5" />} text="Premium Room Service: 24 hrs" />
                  <DetailItem icon={<Utensils className="w-5 h-5" />} text="Gourmet Breakfast: Yes" />
                  <DetailItem icon={<Star className="w-5 h-5" />} text="Special Features: Sauna, Mini Bar, Premium Amenities" />
                </div>
              </div>
            </div>
          ),
          bgColor: "bg-gradient-to-br from-emerald-50 to-teal-100"
        }
      ]
    },
    // Continue for all 11 accommodations...
  ];

  // Common sections that apply to all accommodations
  const commonSections = [
    {
      id: 'gallery',
      icon: <Camera className="w-6 h-6" />,
      title: "GALLERY",
      content: (
        <div className="py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {[1, 2, 3].map((item) => (
              <div 
                key={item} 
                className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center shadow-inner"
              >
                <Camera className="w-12 h-12 text-blue-400" />
              </div>
            ))}
          </div>
          <p className="text-center text-gray-600">
            View our collection of resort photos showcasing amenities and experiences
          </p>
        </div>
      ),
      bgColor: "bg-gradient-to-br from-blue-50 to-blue-100"
    },
    {
      id: 'offers',
      icon: <Tag className="w-6 h-6" />,
      title: "OFFERS & CANCELLATION POLICY",
      content: (
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-2xl shadow-md border-l-4 border-green-500">
            <h3 className="font-bold text-xl mb-4 text-green-700 flex items-center gap-3">
              <Tag className="w-6 h-6" /> SPECIAL OFFERS
            </h3>
            <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">10%</span>
              </div>
              <div>
                <p className="text-gray-700 font-semibold">Weekday Discount</p>
                <p className="text-gray-600">
                  Book 4 days prior check in to avail 10% discount on weekdays (Monday - Thursday).
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-md border-l-4 border-red-500">
            <h3 className="font-bold text-xl mb-6 text-red-700 flex items-center gap-3">
              <XCircle className="w-6 h-6" /> CANCELLATION POLICY
            </h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium">10+ days prior</span>
                </div>
                <span className="font-bold text-green-600">100% Refund</span>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="font-medium">48 hours prior</span>
                </div>
                <span className="font-bold text-yellow-600">25% Deduction</span>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="font-medium">Less than 48 hours</span>
                </div>
                <span className="font-bold text-red-600">No Refund</span>
              </div>
              
              <div className="text-sm text-gray-600 mt-4 space-y-2">
                <p>• No refund for no-shows without cancellation</p>
                <p>• Postponement allowed once (subject to availability)</p>
                <p>• Refunds processed within 10 bank working days</p>
              </div>
            </div>
          </div>
        </div>
      ),
      bgColor: "bg-gradient-to-br from-rose-50 to-pink-100"
    },
    {
      id: 'rules',
      icon: <IdCard className="w-6 h-6" />,
      title: "IMPORTANT POLICIES & FACILITIES",
      content: (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <h3 className="font-bold text-lg mb-4 text-blue-700 flex items-center gap-2">
                <Calendar className="w-5 h-5" /> BOOKING & CHECK-IN
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></div>
                  <span>Prior reservation/booking mandatory</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></div>
                  <span>Valid Indian Govt. ID required (Aadhar/PAN/Driving license/Voters ID/Passport)</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></div>
                  <span>Guest must be above 21 years</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></div>
                  <span>Not recommended for below 12 years / elderly / infants / sick people</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></div>
                  <span>Declaration form to be signed during check-in</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
              <h3 className="font-bold text-lg mb-4 text-purple-700 flex items-center gap-2">
                <CreditCard className="w-5 h-5" /> PAYMENT
              </h3>
              <p className="text-gray-700 p-3 bg-purple-50 rounded-lg">All prices exclude applicable taxes.</p>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md border border-amber-100">
            <h3 className="font-bold text-lg mb-4 text-amber-700 flex items-center gap-2">
              <UtensilsCrossed className="w-5 h-5" /> FOOD & BEVERAGE
            </h3>
            <p className="text-gray-700 p-3 bg-amber-50 rounded-lg">Outside beverages & eatables strictly prohibited.</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md border border-cyan-100">
            <h3 className="font-bold text-lg mb-4 text-cyan-700 flex items-center gap-2">
              <Dumbbell className="w-5 h-5" /> FACILITIES
            </h3>
            <div className="p-3 bg-cyan-50 rounded-lg space-y-2">
              <p className="text-gray-700">Swimming Pools / Mist Dance / Indoor & Outdoor Games</p>
              <p className="text-gray-700">Swimming Costume (Nylon/Polyester) mandatory. Towels to be carried.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-red-100">
              <h3 className="font-bold text-lg mb-4 text-red-700 flex items-center gap-2">
                <Volume2 className="w-5 h-5" /> ADDITIONAL SERVICES
              </h3>
              <p className="text-gray-700 p-3 bg-red-50 rounded-lg">MC/PA system & Team Building Activities available on request (additional cost)</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-orange-100">
              <h3 className="font-bold text-lg mb-4 text-orange-700 flex items-center gap-2">
                <Car className="w-5 h-5" /> ALCOHOL POLICY
              </h3>
              <p className="text-gray-700 p-3 bg-orange-50 rounded-lg">Drink responsibly. Do not drink and drive. Liquor served only to people above 21 years.</p>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md border border-green-100">
            <h3 className="font-bold text-lg mb-4 text-green-700 flex items-center gap-2">
              <Swords className="w-5 h-5" /> ADVENTURE ACTIVITIES
            </h3>
            <div className="space-y-6 text-gray-700">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="font-bold text-green-700 mb-2">1 Coupon</p>
                  <p className="text-sm">Archery, Bottle/Mango Shooting, Commando Net, Rock Climbing, Quake walk, Trampoline, Burma Loop, Russian Ladder, Bamboo Burma, Burma Bridge, Pyramid Walk, Monkey Crawling, Skywalk, Slack line, Rope walk</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="font-bold text-blue-700 mb-2">2 Coupons</p>
                  <p className="text-sm">Zip line, Water Roller, Bull Ride</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <p className="font-bold text-purple-700 mb-2">3 Coupons</p>
                  <p className="text-sm">Kayaking Water Zorbing, Land Zorbing & Fish Spa</p>
                </div>
              </div>
              
              <div className="p-4 bg-amber-50 rounded-lg">
                <p className="font-bold text-amber-700">Paintball (30 bullets): @Rs350/person</p>
              </div>
              
              <p className="text-sm italic mt-4 p-3 bg-gray-50 rounded-lg">
                Declaration form to be signed prior to participation.
              </p>
            </div>
          </div>
        </div>
      ),
      bgColor: "bg-gradient-to-br from-indigo-50 to-violet-100"
    }
  ];

  const getCurrentAccommodation = () => {
    return allAccommodations.find(acc => acc.id === openAccommodation) || allAccommodations[0];
  };

  const currentAccommodation = getCurrentAccommodation();
  const allSections = currentAccommodation ? [...currentAccommodation.sections, ...commonSections] : [];

  if (!openAccommodation) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-purple-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12 pt-8">
          <h1 className="text-4xl md:text-5xl font-bold text-purple-900 mb-4">
            {currentAccommodation.name}
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-4"></div>
          <p className="text-purple-700 text-lg font-medium">{currentAccommodation.description}</p>
          <div className="mt-4 text-3xl font-bold text-purple-600">
            Starting at {currentAccommodation.startingPrice}*
          </div>
        </header>

        {/* Accommodation Selection Accordion */}
        <div className="mb-12 space-y-4">
          {allAccommodations.map((acc, index) => (
            <div 
              key={acc.id}
              className="overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenAccommodation(openAccommodation === acc.id ? null : acc.id)}
                className={`w-full flex items-center justify-between p-6 rounded-2xl shadow-lg transition-all duration-300 ${
                  openAccommodation === acc.id 
                    ? `bg-gradient-to-r from-${acc.color}-600 to-${acc.color}-800 text-white` 
                    : `bg-white hover:bg-${acc.color}-50 text-gray-800`
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${
                    openAccommodation === acc.id 
                      ? 'bg-white/20' 
                      : `bg-${acc.color}-100`
                  }`}>
                    {acc.icon}
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl font-bold">{acc.name}</h3>
                    <p className={`text-sm ${
                      openAccommodation === acc.id ? 'text-white/80' : 'text-gray-600'
                    }`}>
                      {acc.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold">
                    {acc.startingPrice}*
                  </span>
                  <div className={`p-2 rounded-full ${
                    openAccommodation === acc.id ? 'bg-white/20' : `bg-${acc.color}-100`
                  }`}>
                    {openAccommodation === acc.id ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </div>
              </button>
              
              {/* Accordion Content */}
              <div
                ref={el => accordionRefs.current[index] = el}
                id={acc.id}
                className="overflow-hidden"
                style={{ height: openAccommodation === acc.id ? 'auto' : 0 }}
              >
                <div className="pt-6">
                  <div className="sections-container space-y-12">
                    {allSections.map((section, sectionIndex) => (
                      <section
                        key={`${section.id}-${sectionIndex}`}
                        ref={el => sectionRefs.current[sectionIndex] = el}
                        className={`${section.bgColor} rounded-3xl shadow-xl p-6 md:p-8 transition-all duration-500 hover:shadow-2xl border border-white/50`}
                      >
                        <div className="flex items-center gap-4 mb-8">
                          <div className="p-4 bg-white rounded-2xl shadow-lg">
                            {section.icon}
                          </div>
                          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                            {section.title}
                          </h2>
                        </div>
                        
                        <div className="mt-6">
                          {section.content}
                        </div>
                      </section>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-16">
        <Footer />
      </div>
    </div>
  );
};

export default AccomodationDetails;