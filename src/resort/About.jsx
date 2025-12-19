import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import Footer from '../components/Footer';
import { ChevronUp } from 'lucide-react';

const About = () => {
  const imageUrl = '/mango_wallpaper.jpg';
  const textRef = useRef(null);
  const lineRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    // Animate text and line entrance
    gsap.fromTo(
      textRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out' }
    );

    gsap.fromTo(
      lineRef.current,
      { scaleX: 0, opacity: 0 },
      { scaleX: 1, opacity: 0.8, duration: 1, delay: 0.5, ease: 'power3.out' }
    );

    // Animate content paragraphs
    gsap.fromTo(
      contentRef.current.children,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        delay: 1,
        ease: 'power2.out'
      }
    );
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b space-y-6 rounded-lg from-gray-900 to-gray-800">
      {/* Hero Image Section */}
      <div className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden rounded-lg">
        <img
          src={imageUrl}
          alt="Adventure resort banner"
          className="w-full h-full object-cover opacity-80"
          loading="eager"
        />
        
        {/* Aromas of Nature label with effects */}
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/30 via-transparent to-black/10">
          <div className="text-center px-4">
            <h1 
              ref={textRef}
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-wider mb-6 drop-shadow-2xl"
            >
              AROMAS OF NATURE
            </h1>
            <div 
              ref={lineRef}
              className="w-48 h-1 bg-gradient-to-r from-transparent via-yellow-300 to-transparent mx-auto rounded-full opacity-80 shadow-lg transform origin-center"
            ></div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div ref={contentRef} className="max-w-6xl mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <p className="text-lg md:text-xl">
            Surrounded by lush mango trees, this unique getaway situated on Bannerghatta Road about 25 kms from the heart of the cosmo city has carved a niche for itself as a place, where one can unwind in the lap of pristine nature.
          </p>

          <p className="text-lg md:text-xl">
            Spread over 10 acres of mango grove, the getaway has 20 beautifully designed cottages including a cottage atop a tree, which are ethnic and yet very chic and contemporary.
          </p>

          <p className="text-lg md:text-xl">
            The cottages have all the modern amenities including a jacuzzi to infuse freshness into your tired limbs. From reading a book, sitting on a rustic cane recliner with only the chirping of birds to break the silence and rabbits for company to sipping a mocktail after a refreshing swim in the pool while watching the sun go down. The getaway has it all.
          </p>

          <p className="text-lg md:text-xl">
            All the 20 cottages are very different from one another. These have been painstakingly built using eco friendly material, the decor is simple yet elegant and is totally in sync with the architectural theme deployed in the cottage.
          </p>

          <p className="text-lg md:text-xl">
            The resort is the only one on the city outskirts where one can enjoy a family weekend in the lap of nature with all the modern facilities.
          </p>

          <p className="text-lg md:text-xl">
            There is everything to engage every member of the family. Senior citizens can either take a lazy stroll around, soaking in the greenery or just relax on a stone bench on the cobbled pathway surrounded by bamboo trees and enjoy the peace and tranquility of the place.
          </p>

          <p className="text-lg md:text-xl">
            The young with the adventurous streak in them, can try their hand at over 18 adventure games from rock climbing, zip line and water Zorbing to Burma bridge rope ladder, quake walk, archery or paintball.
          </p>

          <p className="text-lg md:text-xl">
            For those who are sporty there is football, cricket, volleyball and table tennis.
          </p>

          <p className="text-lg md:text-xl">
            The getaway apart from it's natural ambience is the fish spa which has become a hit with its guests. You just dip your feet in the pool and let the fish take over and nibble away all the dead skin leaving your feet clean and glowing. It is refreshing to say the least.
          </p>

          <p className="text-lg md:text-xl">
            The resort has adopted the "Go Green" concept by utilising solar power and using garden fresh organic Veggies sourced directly from the local farmers. Upto 30% of the energy consumed is renewable energy.
          </p>

          <p className="text-lg md:text-xl">
            A getaway with everything going for it without good food is like a cake without icing. At chilli pilli the guests can treat themselves to gastronomical delights at the multi cuisine restaurant which serves exotic mocktails, unique only to MangoMist. The mouth slurping barbecue's as you warm Yourself up near the bonfire with the Crimson sky as the backdrop is an experience that will remain etched in your memory. The romantic birds can enjoy a quiet candlelight dinner atop "a Machan", as they sip their wine from their goblets.
          </p>

          <p className="text-lg md:text-xl">
            For those who want to shake a leg and dance away the night, there is mist dance with strobe lights and the DJ playing the latest numbers. The warmth and hospitality of the well trained staff has made its guests come back again and again.
          </p>

          <p className="text-lg md:text-xl">
            Apart from individual and family packages, the getaway has also had some top notch Corporate clients including Accenture and IBM "we have found it to be the best place for team building and brainstorming sessions, the picturesque ambience and quietude really helps us unwind" says the top executive of Accenture.
          </p>

          <p className="text-lg md:text-xl italic border-l-4 border-yellow-400 pl-6 py-2">
            "It has been a labour of love, we have really nurtured it taking care of the minutest detail which would keep our guests happy, it has to be an experience which they cherish. That's been our endeavour" say the father and son duo Venugopal and Rishi.
          </p>
        </div>

        {/* Decorative Elements */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700">
            <div className="text-4xl font-bold text-yellow-400 mb-2">10+</div>
            <div className="text-gray-300">Acres of Mango Grove</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700">
            <div className="text-4xl font-bold text-yellow-400 mb-2">20</div>
            <div className="text-gray-300">Beautiful Cottages</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700">
            <div className="text-4xl font-bold text-yellow-400 mb-2">18+</div>
            <div className="text-gray-300">Adventure Activities</div>
          </div>
        </div>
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
      
    </div>
  );
};

export default About;