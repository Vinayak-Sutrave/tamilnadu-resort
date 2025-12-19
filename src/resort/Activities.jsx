import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
// import all icons namespace-safe to avoid missing named-export issues
import * as Icons from 'lucide-react';
import Footer from '../components/Footer';

const HikingIcon = Icons.Hiking || Icons.Activity || Icons.Walking || Icons.Map;
const TentIcon = Icons.Tent || Icons.Home || Icons.Map;
const FlameIcon = Icons.Flame || Icons.Fire || Icons.Spark;
const BirdIcon = Icons.Bird || Icons.Activity || Icons.Star;
const FishIcon = Icons.Fish || Icons.Anchor || Icons.Activity;
const BikeIcon = Icons.Bike || Icons.Bicycle || Icons.Activity;
const CameraIcon = Icons.Camera || Icons.Image || Icons.Activity;
const MapPinIcon = Icons.MapPin || Icons.Map || Icons.Location;
const CompassIcon = Icons.Compass || Icons.Navigation || Icons.Activity;
const SparklesIcon = Icons.Sparkles || Icons.Star || Icons.Twitter;
const ArrowRightIcon = Icons.ArrowRight || Icons.ChevronRight || Icons.CornerDownRight;
const TreeIcon = Icons.Tree || Icons.Activity || Icons.Map;
const DropletIcon = Icons.Droplet || Icons.Droplets || Icons.Water;
const MountainIcon = Icons.Mountain || Icons.Terrain || Icons.Activity;
const HomeIcon = Icons.Home || Icons.House || Icons.Map;
const CoffeeIcon = Icons.Coffee || Icons.CoffeeTea || Icons.Activity;
const SunsetIcon = Icons.Sunset || Icons.Sun || Icons.Activity;
const ChevronRightIcon = Icons.ChevronRight || Icons.ArrowRight;
const StarIcon = Icons.Star || Icons.Check || Icons.Activity;
const MapIcon = Icons.Map || Icons.MapPin || Icons.Activity;
const NavigationIcon = Icons.Navigation || Icons.Compass || Icons.Activity;
const ActivityIcon = Icons.Activity || Icons.Star || Icons.Map;

// New icons for games
const TargetIcon = Icons.Target || Icons.Circle || Icons.Bullseye;
const VolleyballIcon = Icons.Volleyball || Icons.Circle || Icons.Activity;
const BadmintonIcon = Icons.Badminton || Icons.Activity || Icons.Gamepad2;
const FootballIcon = Icons.Football || Icons.Circle || Icons.Activity;
const TennisIcon = Icons.Tennis || Icons.Activity || Icons.Gamepad2;
const CricketIcon = Icons.Cricket || Icons.Activity || Icons.Gamepad2;
const TableTennisIcon = Icons.TableTennis || Icons.Activity || Icons.Gamepad2;
const ChessIcon = Icons.Chess || Icons.Activity || Icons.Gamepad2;
const CarromIcon = Icons.Circle || Icons.Square || Icons.Gamepad2;
const BoardGameIcon = Icons.Layout || Icons.Grid || Icons.Gamepad2;
const PoolIcon = Icons.Circle || Icons.Table || Icons.Gamepad2;
const CardGameIcon = Icons.Cards || Icons.Layers || Icons.Gamepad2;
const DiceIcon = Icons.Dice5 || Icons.Square || Icons.Gamepad2;
const BowlingIcon = Icons.Circle || Icons.Bowling || Icons.Activity;

// Terms & Conditions Icons
const UserCheckIcon = Icons.UserCheck || Icons.User;
const FileTextIcon = Icons.FileText || Icons.File;
const UsersIcon = Icons.Users || Icons.User;
const BabyIcon = Icons.Baby || Icons.Child;
const ShieldIcon = Icons.Shield || Icons.ShieldCheck;
const AlertTriangleIcon = Icons.AlertTriangle || Icons.AlertCircle;
const CloudRainIcon = Icons.CloudRain || Icons.Cloud;
const XIcon = Icons.X || Icons.XCircle;
const AlertCircleIcon = Icons.AlertCircle || Icons.AlertOctagon;
const FileWarningIcon = Icons.FileWarning || Icons.FileAlert;
const VideoIcon = Icons.Video || Icons.Camera;
const TreePineIcon = Icons.TreePine || Icons.Tree;
const BeerIcon = Icons.Beer || Icons.Coffee;
const BanIcon = Icons.Ban || Icons.XCircle;
const AlertOctagonIcon = Icons.AlertOctagon || Icons.AlertTriangle;
const ClockIcon = Icons.Clock || Icons.Watch;
const PenLineIcon = Icons.PenLine || Icons.Edit;
const CheckIcon = Icons.Check || Icons.CheckCircle;

const Activities = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const cardsRef = useRef([]);
  const floatingIconsRef = useRef([]);
  const [activeSection, setActiveSection] = useState('all');

  const natureActivities = [
    {
      id: 1,
      name: "Nature Trekking",
      icon: HikingIcon,
      description: "Guided treks through lush forests and scenic trails",
      duration: "2-4 hours",
      level: "Moderate",
      color: "from-green-600 to-emerald-800",
      iconColor: "text-green-400",
      category: "nature"
    },
    {
      id: 2,
      name: "Swimming Pool",
      icon: DropletIcon,
      description: "Refresh in our crystal-clear infinity pool",
      duration: "All day",
      level: "Easy",
      color: "from-blue-600 to-cyan-800",
      iconColor: "text-blue-400",
      category: "nature"
    },
    {
      id: 3,
      name: "Bird Watching",
      icon: BirdIcon,
      description: "Spot rare and exotic bird species in their natural habitat",
      duration: "1-2 hours",
      level: "Easy",
      color: "from-yellow-600 to-amber-800",
      iconColor: "text-yellow-400",
      category: "nature"
    },
    {
      id: 4,
      name: "Cycling Trails",
      icon: BikeIcon,
      description: "Explore the resort on well-maintained cycling paths",
      duration: "1-3 hours",
      level: "Moderate",
      color: "from-orange-600 to-red-800",
      iconColor: "text-orange-400",
      category: "nature"
    },
    {
      id: 5,
      name: "Campfire Nights",
      icon: FlameIcon,
      description: "Evening campfires with storytelling and marshmallow roasting",
      duration: "2 hours",
      level: "Easy",
      color: "from-red-600 to-rose-800",
      iconColor: "text-red-400",
      category: "nature"
    },
    {
      id: 6,
      name: "Nature Photography",
      icon: CameraIcon,
      description: "Capture stunning landscapes and wildlife moments",
      duration: "Flexible",
      level: "Easy",
      color: "from-purple-600 to-violet-800",
      iconColor: "text-purple-400",
      category: "nature"
    },
    {
      id: 7,
      name: "Fishing",
      icon: FishIcon,
      description: "Relaxing fishing sessions by the lakeside",
      duration: "2-4 hours",
      level: "Easy",
      color: "from-teal-600 to-sky-800",
      iconColor: "text-teal-400",
      category: "nature"
    },
    {
      id: 8,
      name: "Mountain Viewing",
      icon: MountainIcon,
      description: "Scenic viewpoints overlooking the majestic mountains",
      duration: "1-2 hours",
      level: "Easy",
      color: "from-stone-600 to-gray-800",
      iconColor: "text-stone-300",
      category: "nature"
    }
  ];

  const outdoorGames = [
    {
      id: 9,
      name: "Archery",
      icon: TargetIcon,
      description: "Test your aim with professional archery equipment",
      duration: "1-2 hours",
      level: "Intermediate",
      color: "from-red-600 to-orange-800",
      iconColor: "text-red-400",
      category: "outdoor"
    },
    {
      id: 10,
      name: "Volleyball",
      icon: VolleyballIcon,
      description: "Beach volleyball courts with professional setup",
      duration: "1-2 hours",
      level: "Moderate",
      color: "from-orange-600 to-yellow-800",
      iconColor: "text-orange-400",
      category: "outdoor"
    },
    {
      id: 11,
      name: "Badminton",
      icon: BadmintonIcon,
      description: "Outdoor badminton courts with professional equipment",
      duration: "1-2 hours",
      level: "Easy",
      color: "from-blue-600 to-indigo-800",
      iconColor: "text-blue-400",
      category: "outdoor"
    },
    {
      id: 12,
      name: "Football",
      icon: FootballIcon,
      description: "Grass football field for friendly matches",
      duration: "1-2 hours",
      level: "Moderate",
      color: "from-green-600 to-lime-800",
      iconColor: "text-green-400",
      category: "outdoor"
    },
    {
      id: 13,
      name: "Tennis",
      icon: TennisIcon,
      description: "Professional tennis courts with equipment provided",
      duration: "1-2 hours",
      level: "Intermediate",
      color: "from-purple-600 to-pink-800",
      iconColor: "text-purple-400",
      category: "outdoor"
    },
    {
      id: 14,
      name: "Cricket",
      icon: CricketIcon,
      description: "Cricket pitch with all necessary equipment",
      duration: "2-3 hours",
      level: "Moderate",
      color: "from-yellow-600 to-amber-800",
      iconColor: "text-yellow-400",
      category: "outdoor"
    },
    {
      id: 15,
      name: "Bowling",
      icon: BowlingIcon,
      description: "Outdoor bowling alley with fun for all ages",
      duration: "1-2 hours",
      level: "Easy",
      color: "from-cyan-600 to-teal-800",
      iconColor: "text-cyan-400",
      category: "outdoor"
    }
  ];

  const indoorGames = [
    {
      id: 16,
      name: "Table Tennis",
      icon: TableTennisIcon,
      description: "Professional table tennis tables with tournaments",
      duration: "1-2 hours",
      level: "Easy",
      color: "from-pink-600 to-rose-800",
      iconColor: "text-pink-400",
      category: "indoor"
    },
    {
      id: 17,
      name: "Chess",
      icon: ChessIcon,
      description: "Classic chess sets for strategic minds",
      duration: "30 min - 2 hours",
      level: "Easy",
      color: "from-gray-600 to-slate-800",
      iconColor: "text-gray-300",
      category: "indoor"
    },
    {
      id: 18,
      name: "Carrom",
      icon: CarromIcon,
      description: "Traditional carrom boards for family fun",
      duration: "1-2 hours",
      level: "Easy",
      color: "from-brown-600 to-amber-800",
      iconColor: "text-amber-300",
      category: "indoor"
    },
    {
      id: 19,
      name: "Board Games",
      icon: BoardGameIcon,
      description: "Wide collection of board games for all ages",
      duration: "1-3 hours",
      level: "Easy",
      color: "from-indigo-600 to-violet-800",
      iconColor: "text-indigo-400",
      category: "indoor"
    },
    {
      id: 20,
      name: "Pool Table",
      icon: PoolIcon,
      description: "Professional pool tables with expert guidance",
      duration: "1-2 hours",
      level: "Intermediate",
      color: "from-emerald-600 to-green-800",
      iconColor: "text-emerald-400",
      category: "indoor"
    },
    {
      id: 21,
      name: "Card Games",
      icon: CardGameIcon,
      description: "Various card games including poker and rummy",
      duration: "1-2 hours",
      level: "Easy",
      color: "from-rose-600 to-red-800",
      iconColor: "text-rose-400",
      category: "indoor"
    },
    {
      id: 22,
      name: "Dice Games",
      icon: DiceIcon,
      description: "Fun dice games for group entertainment",
      duration: "30 min - 1 hour",
      level: "Easy",
      color: "from-violet-600 to-purple-800",
      iconColor: "text-violet-400",
      category: "indoor"
    }
  ];

  const allActivities = [...natureActivities, ...outdoorGames, ...indoorGames];

  const filteredActivities = activeSection === 'all' 
    ? allActivities 
    : allActivities.filter(activity => activity.category === activeSection);

  const sections = [
    { id: 'all', label: 'All Activities', count: allActivities.length, color: 'from-emerald-500 to-cyan-500' },
    { id: 'nature', label: 'Nature Activities', count: natureActivities.length, color: 'from-green-500 to-emerald-500' },
    { id: 'outdoor', label: 'Outdoor Games', count: outdoorGames.length, color: 'from-orange-500 to-red-500' },
    { id: 'indoor', label: 'Indoor Games', count: indoorGames.length, color: 'from-purple-500 to-pink-500' }
  ];

  useEffect(() => {
    // Create animation timeline
    const tl = gsap.timeline();

    // Background fade in
    tl.fromTo('.background-overlay',
      { opacity: 0 },
      { opacity: 1, duration: 1.5, ease: "power2.out" }
    );

    // Title animation
    tl.fromTo(titleRef.current,
      {
        y: 100,
        opacity: 0,
        scale: 0.8
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: "back.out(1.7)"
      },
      "-=0.5"
    );

    // Subtitle animation
    tl.fromTo(subtitleRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
      "-=0.3"
    );

    // Cards staggered animation
    tl.fromTo('.activity-card',
      {
        y: 60,
        opacity: 0,
        rotationY: 20
      },
      {
        y: 0,
        opacity: 1,
        rotationY: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: "power2.out"
      },
      "-=0.2"
    );

    // Floating icons animation
    floatingIconsRef.current.forEach((icon, index) => {
      if (icon) {
        gsap.to(icon, {
          y: -20,
          duration: 2 + index * 0.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.1
        });
      }
    });

    // Continuous sparkle rotation
    gsap.to('.sparkle', {
      rotation: 360,
      duration: 10,
      repeat: -1,
      ease: "none"
    });

    // Pulsing glow effect
    gsap.to('.pulse-glow', {
      opacity: 0.6,
      scale: 1.2,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // cleanup
    return () => {
      tl.kill();
      gsap.killTweensOf(floatingIconsRef.current);
    };
  }, []);

  // Animate cards when section changes
  useEffect(() => {
    gsap.fromTo('.activity-card',
      {
        y: 30,
        opacity: 0,
        scale: 0.95
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.05,
        ease: "power2.out"
      }
    );
  }, [activeSection]);

  const renderActivityCard = (activity, index) => {
    const Icon = activity.icon;
    return (
      <div
        key={activity.id}
        className="activity-card group"
      >
        <div className={`bg-gradient-to-br ${activity.color} backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-500 hover:transform hover:scale-[1.03] h-full flex flex-col hover:shadow-2xl hover:shadow-emerald-500/20 relative`}>

          {/* Activity Icon */}
          <div className="relative mb-6">
            <div className={`absolute inset-0 bg-gradient-to-br ${activity.color} opacity-20 blur-xl rounded-full`}></div>
            <div className="relative p-4 bg-white/10 rounded-2xl w-fit mx-auto">
              <Icon className={`w-12 h-12 ${activity.iconColor}`} />
            </div>
          </div>

          {/* Activity Name */}
          <h3 className="text-xl font-bold text-white text-center mb-3">
            {activity.name}
          </h3>

          {/* Description */}
          <p className="text-white/80 text-center text-sm mb-6 flex-grow">
            {activity.description}
          </p>

          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className={`text-xs px-2 py-1 rounded-full ${
              activity.category === 'nature' ? 'bg-green-900/50 text-green-300' :
              activity.category === 'outdoor' ? 'bg-orange-900/50 text-orange-300' :
              'bg-purple-900/50 text-purple-300'
            }`}>
              {activity.category === 'nature' ? 'Nature' : 
               activity.category === 'outdoor' ? 'Outdoor' : 'Indoor'}
            </span>
          </div>

          {/* Details */}
          <div className="mt-auto">
            <div className="flex justify-between items-center text-sm mb-4">
              <div className="flex items-center gap-2 text-white/70">
                <TentIcon className="w-4 h-4" />
                <span>Duration:</span>
              </div>
              <span className="font-semibold text-white">{activity.duration}</span>
            </div>

            <div className="flex justify-between items-center text-sm">
              <div className="flex items-center gap-2 text-white/70">
                <HikingIcon className="w-4 h-4" />
                <span>Level:</span>
              </div>
              <span className={`font-semibold ${
                activity.level === 'Easy' ? 'text-emerald-300' :
                activity.level === 'Moderate' ? 'text-yellow-300' :
                activity.level === 'Intermediate' ? 'text-orange-300' :
                'text-red-300'
              }`}>
                {activity.level}
              </span>
            </div>
          </div>

          {/* Hover Action Arrow */}
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <ArrowRightIcon className="w-6 h-6 text-white/80" />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="relative my-1 mx-1 h-full min-h-screen overflow-hidden rounded-lg">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        />
        <div className="background-overlay absolute inset-0 bg-gradient-to-br from-emerald-900/70 via-blue-900/60 to-purple-900/70 backdrop-blur-sm"></div>
      </div>

      {/* Decorative Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => {
          const icons = [TreeIcon, BirdIcon, MountainIcon, DropletIcon, TargetIcon, ChessIcon];
          const IconComponent = icons[i % 6];
          return (
            <div
              key={i}
              ref={el => floatingIconsRef.current[i] = el}
              className="absolute"
              style={{
                left: `${5 + i * 7.5}%`,
                top: `${10 + Math.random() * 80}%`,
              }}
            >
              <IconComponent className={`w-8 h-8 ${
                i % 6 === 0 ? 'text-green-400/30' :
                i % 6 === 1 ? 'text-yellow-400/30' :
                i % 6 === 2 ? 'text-stone-300/30' :
                i % 6 === 3 ? 'text-blue-400/30' :
                i % 6 === 4 ? 'text-orange-400/30' :
                'text-purple-400/30'
              }`} />
            </div>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen px-4 py-12 md:py-20">
        {/* Sparkle Decorations */}
        <SparklesIcon className="absolute top-8 left-8 md:top-16 md:left-16 w-12 h-12 text-emerald-400/40 sparkle" />
        <SparklesIcon className="absolute bottom-8 right-8 md:bottom-16 md:right-16 w-12 h-12 text-blue-400/40 sparkle" />

        {/* Header Section */}
        <div className="text-center mb-12 md:mb-20 relative">
          {/* Glow Effect */}
          <div className="absolute inset-0 flex justify-center">
            <div className="pulse-glow w-64 h-64 md:w-96 md:h-96 bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
          </div>

          <div className="relative">
            <h1
              ref={titleRef}
              className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-wider mb-6"
            >
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent animate-gradient-x text-2xl sm:text-3xl md:text-4xl lg:text-7xl font-extrabold leading-tight sm:leading-snug tracking-wide block text-center">
                ACTIVITIES
              </span>
            </h1>

            {/* Decorative Lines */}
            <div className="flex justify-center items-center gap-4 mb-6">
              <div className="h-1 w-16 md:w-32 bg-gradient-to-r from-transparent to-emerald-400 rounded-full"></div>
              <CompassIcon className="w-8 h-8 text-emerald-400" />
              <div className="h-1 w-16 md:w-32 bg-gradient-to-r from-emerald-400 to-transparent rounded-full"></div>
            </div>

            <h2
              ref={subtitleRef}
              className="text-2xl md:text-3xl lg:text-4xl font-light text-white/90 tracking-wider"
            >
              <span className="flex items-center justify-center gap-4">
                <MapPinIcon className="w-8 h-8 text-cyan-400" />
                Adventure & Entertainment Awaits
                <MapPinIcon className="w-8 h-8 text-cyan-400" />
              </span>
            </h2>

            {/* Stats Bar */}
            <div className="mt-12 flex flex-wrap justify-center items-center gap-6 md:gap-12">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-emerald-400">{allActivities.length}</div>
                <div className="text-white/70 text-sm md:text-base">Total Activities</div>
              </div>
              <div className="w-px h-8 bg-emerald-400/30"></div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-cyan-400">{natureActivities.length}</div>
                <div className="text-white/70 text-sm md:text-base">Nature Activities</div>
              </div>
              <div className="w-px h-8 bg-emerald-400/30"></div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-orange-400">{outdoorGames.length}</div>
                <div className="text-white/70 text-sm md:text-base">Outdoor Games</div>
              </div>
              <div className="w-px h-8 bg-emerald-400/30"></div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-purple-400">{indoorGames.length}</div>
                <div className="text-white/70 text-sm md:text-base">Indoor Games</div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="max-w-6xl mx-auto mb-12">
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`px-6 py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300 ${
                  activeSection === section.id
                    ? `bg-gradient-to-r ${section.color} text-white shadow-xl transform scale-105`
                    : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2">
                  {section.label}
                  <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs">
                    {section.count}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Activities Grid */}
        <div className="max-w-7xl mx-auto">
          {filteredActivities.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-white/70 text-lg">No activities found in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredActivities.map((activity, index) => renderActivityCard(activity, index))}
            </div>
          )}
        </div>

        {/* Category Highlights */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {/* Nature Activities Highlight */}
          <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/20 backdrop-blur-sm rounded-2xl p-6 border border-green-400/20">
            <div className="flex items-center gap-3 mb-4">
              <TreeIcon className="w-8 h-8 text-green-400" />
              <h3 className="text-xl font-bold text-white">Nature Activities</h3>
            </div>
            <p className="text-white/80 text-sm mb-4">
              Connect with nature through our curated outdoor experiences. Perfect for nature lovers and adventure seekers.
            </p>
            <div className="text-green-300 text-sm">
              {natureActivities.length} activities available
            </div>
          </div>

          {/* Outdoor Games Highlight */}
          <div className="bg-gradient-to-br from-orange-900/30 to-red-900/20 backdrop-blur-sm rounded-2xl p-6 border border-orange-400/20">
            <div className="flex items-center gap-3 mb-4">
              <TargetIcon className="w-8 h-8 text-orange-400" />
              <h3 className="text-xl font-bold text-white">Outdoor Games</h3>
            </div>
            <p className="text-white/80 text-sm mb-4">
              Competitive and fun outdoor sports. Perfect for groups, families, and sports enthusiasts.
            </p>
            <div className="text-orange-300 text-sm">
              {outdoorGames.length} games available
            </div>
          </div>

          {/* Indoor Games Highlight */}
          <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/20 backdrop-blur-sm rounded-2xl p-6 border border-purple-400/20">
            <div className="flex items-center gap-3 mb-4">
              <ChessIcon className="w-8 h-8 text-purple-400" />
              <h3 className="text-xl font-bold text-white">Indoor Games</h3>
            </div>
            <p className="text-white/80 text-sm mb-4">
              Strategic and entertaining indoor games. Perfect for rainy days or relaxing evenings.
            </p>
            <div className="text-purple-300 text-sm">
              {indoorGames.length} games available
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="inline-block relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/20 via-orange-500/20 to-purple-500/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500"></div>
            <button className="relative px-10 py-4 bg-gradient-to-r from-emerald-500 via-orange-500 to-purple-500 text-white font-bold text-lg rounded-full hover:from-emerald-600 hover:via-orange-600 hover:to-purple-600 transform hover:scale-105 transition-all duration-300 shadow-2xl shadow-emerald-500/30">
              <span className="flex items-center gap-3">
                <CompassIcon className="w-6 h-6" />
                Book Your Activities
                <CompassIcon className="w-6 h-6" />
              </span>
            </button>
          </div>

          <p className="text-white/60 mt-6 max-w-2xl mx-auto text-sm md:text-base">
            All activities are conducted under expert supervision with safety as our top priority.
            Equipment provided where necessary. Professional coaching available for all games.
          </p>
        </div>

        {/* Footer Note */}
        <div className="mt-16 pt-8 border-t border-emerald-400/20">
          <div className="text-center">
            <p className="text-white/80 text-lg italic">
              "The only limit to your enjoyment is how many activities you can try!"
            </p>
            <div className="flex items-center justify-center gap-2 mt-4 text-emerald-300">
              <TreeIcon className="w-5 h-5" />
              <TargetIcon className="w-5 h-5" />
              <ChessIcon className="w-5 h-5" />
              <span>- Chilli Pilli Resorts Team</span>
              <TreeIcon className="w-5 h-5" />
              <TargetIcon className="w-5 h-5" />
              <ChessIcon className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${1 + Math.random() * 3}px`,
              height: `${1 + Math.random() * 3}px`,
              backgroundColor:
                i % 4 === 0 ? 'rgba(52, 211, 153, 0.3)' : // emerald - nature
                i % 4 === 1 ? 'rgba(34, 211, 238, 0.3)' : // cyan - pool
                i % 4 === 2 ? 'rgba(249, 115, 22, 0.3)' : // orange - outdoor
                'rgba(168, 85, 247, 0.3)', // purple - indoor
              animation: `pulse 2s ease-in-out infinite ${Math.random() * 5}s`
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
              <Icons.ChevronUp className="w-6 h-6" />
            </button>

        {/* Footer */}
        <div className='mt-12'>
            <Footer />
        </div>
        
    </div>
  );
};

export default Activities;