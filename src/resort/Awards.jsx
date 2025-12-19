import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { 
  Award, Trophy, Star, Leaf, Shield, CheckCircle, 
  Calendar, MapPin, Mail, Phone, Globe, ShieldCheck, 
  FileText, Users, Target, FileCheck, BookOpen, 
  ClipboardCheck, BadgeCheck, ChevronRight, ExternalLink,
  Heart, Sparkles, Clock, Home, Building,
  ChevronUp
} from 'lucide-react';
import Footer from '../components/Footer';

const Awards = () => {
  const awardsImageUrl = '/awards_hero.jpg';
  const titleRef = useRef(null);
  const lineRef = useRef(null);
  const iconsRef = useRef([]);
  const nomineeRef = useRef(null);
  const timelineRef = useRef(null);
  
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedNominee, setSelectedNominee] = useState(null);

  // Nominee Data from the image
  const nomineeData = {
    year: '2017',
    awardProgram: 'WORLD LUXURY HOTEL AWARDS',
    established: 'EST. 2006',
    nomineeText: 'NOMINEE',
    categories: [
      'Best Eco Resort (Regional / National)',
      'Best Garden Resort (Regional / National)'
    ],
    description: 'Chili Pili Resorts, Bangalore has been nominated in World Luxury hotel awards 2017 in the above categories.',
    listing: 'Click here',
    status: 'nominated',
    badge: 'Official Nomination'
  };

  // All awards data - updated with new certifications
  const awardsData = [
    // BEST RESORT OF THE YEAR 2016
    {
      id: 1,
      year: '2016',
      category: 'resort',
      title: 'BEST RESORT OF THE YEAR 2016',
      organization: 'Telangana Tourism & EPICURUS',
      event: 'Indian Hospitality Awards 2016 (9th Edition)',
      date: 'November 6, 2016',
      location: 'Hitex Hotel, Hyderabad',
      description: 'We feel proud to be in this industry, as we have been recognized by the Telangana tourism. This event was conducted by EPICURUS. Mr. M.S. Nagaraj was managing director of it. We competed with India\'s best hotels and resorts.',
      certificateText: 'This is to certify that CHILLI PILLI RESORTS, BANGALORE has been awarded BEST RESORT of the year 2016.',
      details: [
        'Competed with India\'s best hotels and resorts',
        'Award ceremony with 3000+ professionals, cinema stars, business magnets',
        'Recognized by Telangana Tourism',
        '9th Edition of Indian Hospitality Awards'
      ],
      contact: {
        address: 'Page QR: 6-3-1961TA, Road No.: Longton Hills, Hyderabad - 500 001',
        phone: '06464221291',
        email: 'nagaraj@epicuru.in'
      },
      signatory: {
        name: 'N.S. NAGA RAJU',
        position: 'Managing Director',
        organization: 'Telangana Tourism'
      },
      icon: '🏨'
    },

    // ISO 22000-2005 CERTIFICATION
    {
      id: 2,
      year: '2016',
      category: 'iso',
      title: 'ISO 22000-2005 CERTIFIED',
      organization: 'TUV NORD',
      subtitle: 'Food Safety Management Systems',
      description: 'It is our immense pleasure to express our achievement of certifying our self with renowned ISO agent TUV NORD Certificate Registration No.44 281 1G39135. Audit report No:25-7395/2016. Issued as on November 15 2016.',
      recognition: 'This certification is the result of our teamwork and hard work of all internal auditors to ensure the guest satisfaction with food safety practices.',
      certificateDetails: {
        registration: '44 281 1G39135',
        auditReport: '25-7395/2016',
        issueDate: 'November 15, 2016',
        scope: 'Food Safety Management Systems as per DIN EN ISO 22000 - 2005',
        validity: 'Valid for 3 years',
        certifiedFor: 'Production of Food & Beverages, Transportation, Storage, Service'
      },
      details: [
        'Food Safety Management Systems certification',
        'Internationally recognized quality standard',
        'Ensures safe food handling and preparation',
        'Comprehensive audit process',
        'Valid for the entire food chain'
      ],
      icon: '✅',
      bgColor: 'from-blue-50 to-indigo-50'
    },

    // WORLD LUXURY HOTEL AWARDS 2017 - Luxury Tented Camp
    {
      id: 3,
      year: '2017',
      category: 'luxury',
      title: 'WORLD LUXURY HOTEL AWARDS',
      award: 'Luxury Tented Camp Continent Winner: Asia',
      organization: 'World Luxury Hotel Awards',
      description: 'Chili Pili Resorts, Bangalore won in The World Luxury hotel awards 2017 in the above category.',
      recognition: 'This award serves as recognition of sustained commitment to excellence in behavior and water-weather environments. It is a valuable tool for the hospitality industry.',
      details: [
        'Continental level winner',
        'Recognizes excellence in luxury hospitality',
        'Sustained commitment to environmental excellence'
      ],
      listing: 'Click here',
      icon: '🏕️'
    },

    // Additional World Luxury Hotel Award
    {
      id: 4,
      year: '2017',
      category: 'luxury',
      title: 'WORLD LUXURY HOTEL AWARDS',
      award: 'Luxury Tented Camp',
      organization: 'World Luxury Hotel Awards',
      subtitle: 'Certificates',
      description: 'Recognized for excellence in luxury tented camp hospitality and unique guest experiences.',
      details: [
        'Awarded for exceptional tented camp facilities',
        'Recognition of unique luxury experiences',
        'World-class hospitality standards'
      ],
      icon: '⛺',
      simpleCert: true
    },

    // WORLD LUXURY HOTEL AWARDS 2017 - Luxury Eco/Green Hotel
    {
      id: 5,
      year: '2017',
      category: 'eco',
      title: 'WORLD LUXURY HOTEL AWARDS',
      award: 'Luxury Eco/Green Hotel Regional Winner: South West Asia',
      organization: 'World Luxury Hotel Awards',
      description: 'Chili Pili Resorts, Bangalore won in The World Luxury hotel awards 2017 in the above category.',
      recognition: 'This annual event serves as recognition of sustained commitment to excellence in biodiversity and sustainability.',
      details: [
        'Regional Winner for South West Asia',
        'Focus on biodiversity and sustainability',
        'Excellence in luxury eco-tourism'
      ],
      listing: 'Click here',
      icon: '🌿'
    },

    // BEST GREEN RESORT INDIA 2018
    {
      id: 6,
      year: '2018',
      category: 'green',
      title: 'BEST GREEN RESORT INDIA',
      subtitle: 'INDA',
      organization: 'TRAVEL Awards South 2018',
      description: 'Chili Pili Resorts, Bangalore won The Best Green Resort from India award.',
      details: [
        'Recognized as the Best Green Resort in India',
        'Awarded at TRAVEL Awards South 2018',
        'Commitment to eco-friendly practices'
      ],
      secondTitle: 'SOUTH 2018',
      secondAward: 'BEST GREEN RESORT',
      awardedTo: 'Chili Pili Resort',
      icon: '🏆'
    },

    // Additional Luxury Award
    {
      id: 7,
      year: '2017',
      category: 'luxury',
      title: 'WORLD LUXURY HOTEL AWARDS',
      award: 'Luxury Eco/Green Hotel Regional Winner: South West Asia',
      organization: 'World Luxury Hotel Awards',
      description: 'This award serves as recognition of sustained commitment to excellence in benefiting and automotive advancement for international luxury hospitality industry.',
      details: [
        'Regional Winner for South West Asia',
        'Recognition of sustained excellence',
        'International luxury hospitality standards'
      ],
      icon: '⭐'
    },

    // 2020 Sustainability Award
    {
      id: 8,
      year: '2020',
      category: 'eco',
      title: 'SUSTAINABLE TOURISM AWARD',
      award: 'Gold Certification',
      organization: 'Green Globe International',
      description: 'Awarded for outstanding commitment to sustainable tourism practices and environmental conservation.',
      details: [
        'Gold level certification',
        'Renewable energy implementation',
        'Water conservation excellence',
        'Local community support'
      ],
      icon: '🌍'
    },

    // 2021 Guest Excellence Award
    {
      id: 9,
      year: '2021',
      category: 'guest',
      title: 'GUEST EXCELLENCE AWARD',
      award: 'TripAdvisor Travelers\' Choice',
      organization: 'TripAdvisor',
      description: 'Recognized for consistently outstanding guest reviews and exceptional service delivery.',
      details: [
        'Top 1% of hotels worldwide',
        'Consistent 5-star ratings',
        'Exceptional service excellence',
        'Repeat guest recognition'
      ],
      icon: '👑'
    }
  ];

  // Filter awards by category
  const filteredAwards = activeCategory === 'ALL' 
    ? awardsData 
    : awardsData.filter(award => award.category === activeCategory);

  // Categories for filtering
  const categories = [
    { id: 'ALL', label: 'All Awards', icon: '🏆', count: awardsData.length },
    { id: 'resort', label: 'Resort Awards', icon: '🏨', count: awardsData.filter(a => a.category === 'resort').length },
    { id: 'iso', label: 'ISO Certifications', icon: '✅', count: awardsData.filter(a => a.category === 'iso').length },
    { id: 'luxury', label: 'Luxury Awards', icon: '⭐', count: awardsData.filter(a => a.category === 'luxury').length },
    { id: 'eco', label: 'Eco Awards', icon: '🌿', count: awardsData.filter(a => a.category === 'eco').length },
    { id: 'green', label: 'Green Awards', icon: '♻️', count: awardsData.filter(a => a.category === 'green').length },
    { id: 'guest', label: 'Guest Awards', icon: '👑', count: awardsData.filter(a => a.category === 'guest').length }
  ];

  useEffect(() => {
    // Initialize GSAP timeline
    timelineRef.current = gsap.timeline();

    // Animate title
    timelineRef.current.fromTo(
      titleRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out' }
    );

    // Animate line
    timelineRef.current.fromTo(
      lineRef.current,
      { scaleX: 0, opacity: 0 },
      { scaleX: 1, opacity: 0.8, duration: 1, ease: 'power3.out' },
      '-=0.5'
    );

    // Animate decorative icons
    iconsRef.current.forEach((icon, index) => {
      if (icon) {
        timelineRef.current.fromTo(
          icon,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: 'back.out(1.7)'
          },
          `+=${0.1 * index}`
        );
      }
    });

    // Animate nominee section
    if (nomineeRef.current) {
      timelineRef.current.fromTo(
        nomineeRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power2.out'
        },
        '+=0.5'
      );
    }

    // Animate awards grid
    timelineRef.current.fromTo(
      '.award-card',
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: 'power2.out'
      },
      '+=0.3'
    );

    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, []);

  // Nominee Card Component
  const NomineeCard = () => (
    <div 
      ref={nomineeRef}
      className="mb-12 sm:mb-16 transform transition-all duration-500 hover:scale-[1.02]"
    >
      <div className="bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 rounded-2xl sm:rounded-3xl shadow-lg sm:shadow-2xl overflow-hidden border border-purple-700 relative group">
        {/* Animated background elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-blue-500/10 animate-pulse"></div>
        
        {/* Glowing orb effects */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
        <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
        
        <div className="relative z-10 p-4 sm:p-6 md:p-8 lg:p-12">
          {/* Nominee Badge */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 sm:p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg sm:rounded-xl shadow-lg">
                  <Heart className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white uppercase tracking-wider">
                    {nomineeData.nomineeText}
                  </h3>
                  <p className="text-purple-300 text-xs sm:text-sm mt-1">{nomineeData.established}</p>
                </div>
              </div>
            </div>
            
            <div className="self-end sm:self-center px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full shadow-lg">
              <span className="font-bold text-white text-xs sm:text-sm uppercase tracking-wider">
                {nomineeData.badge}
              </span>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
            {/* Left Column - Award Info */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight">
                {nomineeData.awardProgram}
              </h2>
              
              <div className="mb-4 sm:mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-full text-xs sm:text-sm font-bold mb-4 sm:mb-6">
                  <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>{nomineeData.year} NOMINEE</span>
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <div>
                  <h4 className="text-base sm:text-lg md:text-xl font-bold text-white mb-2 sm:mb-3 flex items-center gap-2">
                    <Award className="w-4 h-4 sm:w-5 sm:h-5" />
                    Award Category:
                  </h4>
                  <ul className="space-y-1.5 sm:space-y-2">
                    {nomineeData.categories.map((category, index) => (
                      <li key={index} className="flex items-start gap-2 sm:gap-3">
                        <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-purple-300 mt-0.5 sm:mt-1 flex-shrink-0" />
                        <span className="text-sm sm:text-base md:text-lg text-white font-medium">{category}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Column - Details */}
            <div>
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/20">
                <h4 className="text-base sm:text-lg md:text-xl font-bold text-white mb-3 sm:mb-4 flex items-center gap-2">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                  Description:
                </h4>
                <p className="text-purple-100 text-sm sm:text-base leading-relaxed">
                  {nomineeData.description}
                </p>
                
                <div className="mt-4 sm:mt-6">
                  <h4 className="text-base sm:text-lg md:text-xl font-bold text-white mb-3 sm:mb-4 flex items-center gap-2">
                    <Globe className="w-4 h-4 sm:w-5 sm:h-5" />
                    Official Listing:
                  </h4>
                  <button className="group flex items-center justify-center sm:justify-start gap-2 sm:gap-3 w-full sm:w-auto px-4 py-2.5 sm:px-6 sm:py-3 bg-gradient-to-r from-white to-gray-100 text-purple-900 font-bold rounded-lg sm:rounded-xl hover:from-gray-100 hover:to-white transition-all duration-300 transform hover:scale-105 text-sm sm:text-base">
                    <span>{nomineeData.listing}</span>
                    <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-4 sm:pt-6 border-t border-white/20">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
              <div className="text-center sm:text-left">
                <div className="text-lg sm:text-xl md:text-2xl font-bold text-white tracking-wider">
                  {nomineeData.awardProgram}
                </div>
                <div className="text-purple-300 text-xs sm:text-sm mt-1">
                  {nomineeData.established}
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                <div className="flex items-center gap-2">
                  <Home className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-purple-300" />
                  <span className="text-white text-xs sm:text-sm md:text-base font-medium">Chili Pili Resorts, Tamilnadu</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-yellow-300" />
                  <span className="text-white text-xs sm:text-sm md:text-base font-medium">Luxury Hospitality Excellence</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Function to render ISO certification card
  const renderISOCertificate = (award) => (
    <div className={`award-card bg-gradient-to-br ${award.bgColor || 'from-blue-50 to-indigo-50'} rounded-xl sm:rounded-2xl shadow-lg sm:shadow-2xl overflow-hidden border border-blue-200 hover:shadow-xl sm:hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2`}>
      <div className="p-4 sm:p-6 md:p-8">
        {/* Certificate Header */}
        <div className="flex flex-col sm:flex-row items-start justify-between gap-4 sm:gap-0 mb-4 sm:mb-6">
          <div className="flex-1">
            <div className="flex items-start sm:items-center gap-3 mb-3">
              <div className="p-2 sm:p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg sm:rounded-xl">
                <FileCheck className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 leading-tight">
                  {award.title}
                </h3>
                <div className="text-sm sm:text-base md:text-lg font-semibold text-blue-600 mt-1">{award.organization}</div>
                {award.subtitle && (
                  <div className="text-xs sm:text-sm md:text-md font-medium text-blue-500">{award.subtitle}</div>
                )}
              </div>
            </div>
            
            {/* Certificate Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full text-xs sm:text-sm font-bold mt-3">
              <BadgeCheck className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>ISO CERTIFIED</span>
            </div>
          </div>
          <div className="text-4xl sm:text-5xl opacity-20">{award.icon}</div>
        </div>

        {/* Certificate Description */}
        <div className="mb-4 sm:mb-6">
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-3 sm:mb-4">{award.description}</p>
          
          {award.recognition && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 sm:p-4 md:p-5 rounded-lg sm:rounded-xl border border-blue-200 mb-3 sm:mb-4">
              <p className="text-gray-700 text-sm sm:text-base">{award.recognition}</p>
            </div>
          )}

          {/* Certificate Details Box */}
          <div className="bg-white border-2 border-blue-300 rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6 mb-4 sm:mb-6 shadow-inner">
            <h4 className="text-base sm:text-lg md:text-xl font-bold text-blue-800 mb-3 sm:mb-4 text-center">CERTIFICATE DETAILS</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center gap-2 sm:gap-3">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                  <div>
                    <div className="text-xs sm:text-sm text-gray-500">Registration No.</div>
                    <div className="font-mono font-bold text-blue-700 text-sm sm:text-base">{award.certificateDetails.registration}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 sm:gap-3">
                  <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                  <div>
                    <div className="text-xs sm:text-sm text-gray-500">Audit Report</div>
                    <div className="font-mono font-bold text-blue-700 text-sm sm:text-base">{award.certificateDetails.auditReport}</div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center gap-2 sm:gap-3">
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                  <div>
                    <div className="text-xs sm:text-sm text-gray-500">Issue Date</div>
                    <div className="font-bold text-blue-700 text-sm sm:text-base">{award.certificateDetails.issueDate}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 sm:gap-3">
                  <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                  <div>
                    <div className="text-xs sm:text-sm text-gray-500">Validity</div>
                    <div className="font-bold text-green-600 text-sm sm:text-base">{award.certificateDetails.validity}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Scope of Certification */}
            <div className="mb-3 sm:mb-4">
              <h5 className="font-bold text-gray-700 text-sm sm:text-base mb-1 sm:mb-2 flex items-center gap-2">
                <Target className="w-4 h-4 sm:w-5 sm:h-5" />
                Scope of Certification:
              </h5>
              <p className="text-gray-600 text-xs sm:text-sm bg-blue-50 p-2 sm:p-3 rounded-lg">
                {award.certificateDetails.scope}
              </p>
            </div>

            {/* Certified For */}
            <div>
              <h5 className="font-bold text-gray-700 text-sm sm:text-base mb-1 sm:mb-2 flex items-center gap-2">
                <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                Certified For:
              </h5>
              <p className="text-gray-600 text-xs sm:text-sm">{award.certificateDetails.certifiedFor}</p>
            </div>
          </div>

          {/* Details List */}
          <ul className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
            {award.details.map((detail, idx) => (
              <li key={idx} className="flex items-start gap-2 text-gray-600 text-sm sm:text-base">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>

          {/* ISO Seal */}
          <div className="relative mt-6 sm:mt-8">
            <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto bg-gradient-to-br from-white to-blue-50 rounded-full border-4 border-blue-300 flex items-center justify-center shadow-lg sm:shadow-xl">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-blue-700 mb-1 sm:mb-2">ISO</div>
                <div className="text-xl sm:text-2xl font-bold text-blue-800">22000</div>
                <div className="w-20 sm:w-24 h-1 bg-blue-500 mx-auto my-2 sm:my-3 rounded-full"></div>
                <div className="text-sm sm:text-md font-semibold text-blue-900">2005</div>
                <div className="text-xs text-gray-600 mt-1 sm:mt-2">CERTIFIED</div>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-2xl sm:text-3xl">
              ✅
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Function to render simple luxury certificate
  const renderSimpleLuxuryCert = (award) => (
    <div className="award-card bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl sm:rounded-2xl shadow-lg sm:shadow-2xl overflow-hidden border border-amber-200 hover:shadow-xl sm:hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2">
      <div className="p-4 sm:p-6 md:p-8">
        {/* Certificate Header */}
        <div className="text-center mb-4 sm:mb-6">
          <div className="text-xs sm:text-sm font-semibold text-amber-600 uppercase tracking-wider mb-1 sm:mb-2">
            {award.subtitle}
          </div>
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 leading-tight mb-1 sm:mb-2">
            {award.title}
          </h3>
          <div className="text-sm sm:text-base md:text-lg font-medium text-gray-600">A WARDS</div>
        </div>

        {/* Award Badge */}
        <div className="relative mb-6 sm:mb-8">
          <div className="w-36 h-36 sm:w-48 sm:h-48 mx-auto bg-gradient-to-br from-yellow-100 to-amber-100 rounded-full border-4 border-amber-300 flex items-center justify-center shadow-lg">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">{award.icon}</div>
              <div className="text-lg sm:text-xl md:text-2xl font-bold text-amber-800">{award.award}</div>
              <div className="w-24 sm:w-32 h-1 bg-amber-500 mx-auto my-2 sm:my-3 rounded-full"></div>
              <div className="text-sm sm:text-md font-semibold text-amber-900">AWARD</div>
            </div>
          </div>
          
          {/* Resort Name */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-4 sm:translate-y-6 md:translate-y-8 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-full shadow-lg text-sm sm:text-base">
            <div className="font-bold">Chili Pili Resorts</div>
          </div>
        </div>

        {/* Award Details */}
        <div className="text-center">
          <div className="text-sm sm:text-base md:text-lg font-semibold text-gray-700 mb-1 sm:mb-2">{award.organization}</div>
          <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4">{award.description}</p>
          
          {/* Year Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full text-xs sm:text-sm font-bold">
            <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
            <span>{award.year}</span>
          </div>
        </div>

        {/* Details List */}
        <div className="mt-4 sm:mt-6">
          <ul className="space-y-1.5 sm:space-y-2">
            {award.details.map((detail, idx) => (
              <li key={idx} className="flex items-center gap-2 text-gray-600 text-xs sm:text-sm">
                <Star className="w-3 h-3 sm:w-4 sm:h-4 text-amber-500 flex-shrink-0" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Decorative Elements */}
        <div className="mt-6 sm:mt-8 flex justify-center space-x-3 sm:space-x-4 opacity-50">
          <Trophy className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-amber-400" />
          <Award className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-amber-400" />
          <Star className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-amber-400" />
        </div>
      </div>
    </div>
  );

  // Function to render award card based on type
  const renderAwardCard = (award) => {
    // Special handling for ISO certificate
    if (award.category === 'iso') {
      return renderISOCertificate(award);
    }
    
    // Special handling for simple luxury certificate
    if (award.simpleCert) {
      return renderSimpleLuxuryCert(award);
    }

    // Render for other award types
    return (
      <div className="award-card bg-gradient-to-br from-white to-gray-50 rounded-lg sm:rounded-xl shadow-lg sm:shadow-2xl overflow-hidden border border-gray-200 hover:shadow-xl sm:hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2">
        <div className="p-4 sm:p-6 md:p-8">
          {/* Award Header */}
          <div className="flex flex-col sm:flex-row items-start justify-between gap-4 sm:gap-0 mb-4 sm:mb-6 rounded-lg">
            <div className="flex-1 rounded-lg">
              <div className="flex items-start sm:items-center gap-3 mb-3 rounded-lg">
                <div className={`p-2 sm:p-3 rounded-lg sm:rounded-xl ${
                  award.category === 'luxury' ? 'bg-gradient-to-br from-purple-500 to-pink-600' :
                  award.category === 'eco' ? 'bg-gradient-to-br from-green-500 to-emerald-600' :
                  award.category === 'green' ? 'bg-gradient-to-br from-blue-500 to-cyan-600' :
                  award.category === 'guest' ? 'bg-gradient-to-br from-yellow-500 to-orange-600' :
                  'bg-gradient-to-br from-amber-500 to-orange-600'
                }`}>
                  {award.category === 'eco' || award.category === 'green' ? (
                    <Leaf className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                  ) : award.category === 'guest' ? (
                    <Star className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                  ) : (
                    <Trophy className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 leading-tight">
                    {award.title}
                  </h3>
                  <div className="text-sm sm:text-base md:text-lg font-semibold text-gray-600 mt-1">{award.organization}</div>
                </div>
              </div>
              
              {/* Year Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full text-xs sm:text-sm font-bold mt-3">
                <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>{award.year}</span>
              </div>
            </div>
            <div className="text-4xl sm:text-5xl opacity-20">{award.icon}</div>
          </div>

          {/* Award Details */}
          <div className="mb-4 sm:mb-6">
            {/* Award Type */}
            <div className="mb-4 sm:mb-6">
              {award.award && (
                <div className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-1 sm:mb-2">{award.award}</div>
              )}
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-3 sm:mb-4">{award.description}</p>
              
              {award.recognition && (
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-3 sm:p-4 md:p-5 rounded-lg sm:rounded-xl border border-gray-200 mb-3 sm:mb-4">
                  <p className="text-gray-700 text-sm sm:text-base">{award.recognition}</p>
                </div>
              )}

              {/* Details List */}
              <ul className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-4">
                {award.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-600 text-sm sm:text-base">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              {award.listing && (
                <div className="mt-3 sm:mt-4">
                  <button className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2 text-sm sm:text-base">
                    <Globe className="w-3 h-3 sm:w-4 sm:h-4" />
                    {award.listing}
                  </button>
                </div>
              )}
            </div>

            {/* Second Award Section (for green award) */}
            {award.secondTitle && (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl border border-green-200 mt-4 sm:mt-6">
                <div className="text-center">
                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-green-800 mb-1 sm:mb-2">{award.secondTitle}</div>
                  <div className="text-base sm:text-lg md:text-xl font-semibold text-green-700 mb-2 sm:mb-3">{award.secondAward}</div>
                  <div className="w-24 sm:w-32 h-1 bg-green-500 mx-auto my-2 sm:my-4 rounded-full"></div>
                  <div className="text-sm sm:text-base md:text-lg font-bold text-gray-800">Awarded to</div>
                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-green-900 mt-1 sm:mt-2">{award.awardedTo}</div>
                </div>
              </div>
            )}

            {/* Award Seal */}
            <div className="mt-6 sm:mt-8 relative">
              <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto bg-gradient-to-br from-yellow-100 to-amber-100 rounded-full border-4 border-yellow-300 flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-yellow-700">{award.year}</div>
                  <div className="text-xs sm:text-sm font-bold text-amber-800">AWARD</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <div className="relative w-full h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] overflow-hidden">
        <img
          src={awardsImageUrl}
          alt="Awards background"
          className="w-full h-full object-cover opacity-80"
          loading="eager"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>

        {/* Decorative Icons */}
        <div 
          ref={el => iconsRef.current[0] = el}
          className="absolute top-1/4 left-4 sm:left-10 text-yellow-300 opacity-30"
        >
          <Award className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16" />
        </div>
        
        <div 
          ref={el => iconsRef.current[1] = el}
          className="absolute top-1/3 right-4 sm:right-10 text-yellow-300 opacity-30"
        >
          <Trophy className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20" />
        </div>
        
        <div 
          ref={el => iconsRef.current[2] = el}
          className="absolute bottom-1/4 left-8 sm:left-20 text-yellow-300 opacity-30"
        >
          <Star className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12" />
        </div>

        {/* Awards & Certificates Tag */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <h1 
              ref={titleRef}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-white 
                       tracking-wider mb-4 sm:mb-6 drop-shadow-2xl"
            >
              AWARDS & CERTIFICATES
            </h1>
            <div 
              ref={lineRef}
              className="w-40 sm:w-48 md:w-56 lg:w-64 h-1 bg-gradient-to-r from-transparent via-yellow-300 to-transparent 
                       mx-auto rounded-full opacity-80 shadow-lg transform origin-center"
            ></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-12 md:py-16 lg:py-20">
        {/* Nominee Section */}
        <div className="mb-12 sm:mb-16">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
              Prestigious Nominations
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-3xl mx-auto px-2">
              Being nominated for international awards is a testament to our commitment to excellence
              and recognition by industry leaders.
            </p>
          </div>
          
          <NomineeCard />
        </div>

        {/* Awards Section */}
        <div className="mb-12 sm:mb-16">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
              Awards & Achievements
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-3xl mx-auto px-2">
              From prestigious awards to international certifications, Chili Pili Resorts has been 
              consistently recognized for excellence in hospitality, sustainability, and safety standards.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex overflow-x-auto pb-2 mb-6 sm:mb-8 sm:flex-wrap sm:justify-center gap-2 sm:gap-3 md:gap-4 px-2 sm:px-0">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-1 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 md:px-5 md:py-3 rounded-lg sm:rounded-xl font-medium transition-all duration-300 transform hover:scale-105 flex-shrink-0 ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-yellow-400 hover:text-yellow-600'
                }`}
              >
                <span className="text-lg sm:text-xl">{category.icon}</span>
                <span className="text-xs sm:text-sm md:text-base whitespace-nowrap">{category.label}</span>
                <span className={`ml-1 sm:ml-2 px-1.5 py-0.5 sm:px-2 sm:py-1 text-xs rounded-full ${
                  activeCategory === category.id ? 'bg-white text-orange-500' : 'bg-gray-100 text-gray-600'
                }`}>
                  {category.count}
                </span>
              </button>
            ))}
          </div>

          {/* Awards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-12 sm:mb-16">
            {filteredAwards.map((award) => (
              <div key={award.id}>
                {renderAwardCard(award)}
              </div>
            ))}
          </div>
        </div>

        {/* Certification Summary */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl sm:rounded-2xl shadow-lg sm:shadow-2xl p-4 sm:p-6 md:p-8 lg:p-12 text-white mb-8 sm:mb-12">
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4">Certifications & Standards</h3>
            <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto px-2">
              Our commitment to quality, safety, and sustainability is backed by international certifications
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {[
              {
                icon: '✅',
                title: 'ISO 22000:2005',
                description: 'Food Safety Management System'
              },
              {
                icon: '🌿',
                title: 'Green Certification',
                description: 'Sustainable Tourism Practices'
              },
              {
                icon: '⭐',
                title: 'Luxury Standards',
                description: 'World Luxury Hotel Awards'
              },
              {
                icon: '🏆',
                title: 'Industry Recognition',
                description: 'Multiple National & International Awards'
              }
            ].map((cert, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-gray-700 to-gray-800 p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl border border-gray-600 hover:border-yellow-400 transition-all duration-300 text-center group hover:scale-105"
              >
                <div className="text-3xl sm:text-4xl mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform">{cert.icon}</div>
                <h4 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold mb-1 sm:mb-2">{cert.title}</h4>
                <p className="text-gray-300 text-xs sm:text-sm">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Yearly Achievement Timeline */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-4 sm:p-6 md:p-8 lg:p-12 mb-8 sm:mb-12">
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-6 sm:mb-8 text-center">
            Journey of Excellence
          </h3>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 sm:left-1/2 transform sm:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
            
            {/* Timeline items */}
            {[
              { year: '2016', title: 'Best Resort Award', desc: 'Indian Hospitality Awards' },
              { year: '2016', title: 'ISO Certification', desc: 'Food Safety Management' },
              { year: '2017', title: 'World Luxury Awards', desc: 'Multiple Nominations & Wins' },
              { year: '2018', title: 'Green Resort Award', desc: 'National Recognition' },
              { year: '2020', title: 'Sustainability Award', desc: 'Gold Certification' },
              { year: '2021', title: 'Guest Excellence', desc: 'TripAdvisor Top 1%' }
            ].map((item, index) => (
              <div 
                key={index}
                className={`relative flex items-center mb-6 sm:mb-8 ${index % 2 === 0 ? 'justify-start pr-12 sm:pr-12' : 'justify-end pl-12 sm:pl-12'}`}
              >
                <div className={`w-full sm:w-1/2 ${index % 2 === 0 ? 'text-right pr-8 sm:pr-8' : 'text-left pl-8 sm:pl-8'}`}>
                  <div className="bg-white p-3 sm:p-4 rounded-lg sm:rounded-xl shadow-md border border-gray-200">
                    <div className="text-sm sm:text-base md:text-lg font-bold text-gray-800">{item.title}</div>
                    <div className="text-gray-600 text-xs sm:text-sm mt-1">{item.desc}</div>
                    <div className="text-blue-600 font-bold mt-1 sm:mt-2 text-sm sm:text-base">{item.year}</div>
                  </div>
                </div>
                <div className="absolute left-6 sm:left-1/2 transform -translate-x-1/2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full border-2 sm:border-3 md:border-4 border-white shadow-lg"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Commitment Statement */}
        <div className="text-center">
          <div className="inline-flex flex-col items-center justify-center gap-3 sm:gap-4 bg-gradient-to-r from-green-50 to-emerald-50 px-4 sm:px-6 md:px-8 py-6 sm:py-8 rounded-xl sm:rounded-2xl border border-green-200 max-w-2xl mx-auto">
            <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-green-600" />
            <div>
              <p className="text-gray-700 font-medium text-sm sm:text-base md:text-lg px-2">
                "Our certifications and awards are not just achievements, but commitments - 
                commitments to excellence, safety, sustainability, and unforgettable experiences 
                for every guest."
              </p>
              <p className="text-gray-500 text-xs sm:text-sm mt-2 sm:mt-3">- Chili Pili Resorts Management</p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating decorative elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(window.innerWidth < 640 ? 8 : 15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 sm:w-1 sm:h-1 bg-yellow-400 rounded-full opacity-20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          ></div>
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
        <div className='mt-12'>
            <Footer />
        </div>
        
        {/* Add custom CSS for animations */}
        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
          
          /* Custom scrollbar for category filter on mobile */
          .overflow-x-auto::-webkit-scrollbar {
            height: 4px;
          }
          .overflow-x-auto::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 2px;
          }
          .overflow-x-auto::-webkit-scrollbar-thumb {
            background: #888;
            border-radius: 2px;
          }
          .overflow-x-auto::-webkit-scrollbar-thumb:hover {
            background: #555;
          }
        `}</style>

    </div>
  );
};

export default Awards;