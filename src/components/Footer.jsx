import React, { useRef, useEffect } from 'react';
import { 
  Mail, Phone, MapPin, Home, Briefcase, FileText, Shield, 
  Copyright, ArrowRight, Heart, MessageCircle, Smartphone,
  Info
} from 'lucide-react';

const Footer = () => {
  const footerRef = useRef(null);
  const contactRef = useRef(null);
  const exploreRef = useRef(null);
  const linksRef = useRef([]);
  const copyrightRef = useRef(null);
  const dividerRef = useRef(null);
  const whatsappBtnRef = useRef(null);

  // WhatsApp contact number
  const whatsappNumber = '+918550000366';
  const whatsappMessage = 'Hello! I would like to get more information about your services.';

  useEffect(() => {
    // Fade in animation on mount
    if (footerRef.current) {
      footerRef.current.style.opacity = '0';
      footerRef.current.style.transform = 'translateY(50px)';
      
      setTimeout(() => {
        footerRef.current.style.transition = 'all 1s ease-out';
        footerRef.current.style.opacity = '1';
        footerRef.current.style.transform = 'translateY(0)';
      }, 100);
    }

    // Animate sections
    setTimeout(() => {
      if (contactRef.current) {
        contactRef.current.style.transition = 'all 0.8s ease-out';
        contactRef.current.style.opacity = '1';
        contactRef.current.style.transform = 'translateY(0)';
      }
      if (exploreRef.current) {
        exploreRef.current.style.transition = 'all 0.8s ease-out';
        exploreRef.current.style.opacity = '1';
        exploreRef.current.style.transform = 'translateY(0)';
      }
    }, 300);

    // Animate links
    linksRef.current.forEach((link, index) => {
      if (link) {
        setTimeout(() => {
          link.style.transition = 'all 0.6s ease-out';
          link.style.opacity = '1';
          link.style.transform = 'translateX(0)';
        }, 500 + index * 100);
      }
    });

    // Animate copyright
    setTimeout(() => {
      if (copyrightRef.current) {
        copyrightRef.current.style.transition = 'all 0.8s ease-out';
        copyrightRef.current.style.opacity = '1';
        copyrightRef.current.style.transform = 'translateY(0)';
      }
    }, 800);

    // Animate WhatsApp button
    setTimeout(() => {
      if (whatsappBtnRef.current) {
        whatsappBtnRef.current.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        whatsappBtnRef.current.style.opacity = '1';
        whatsappBtnRef.current.style.transform = 'translateX(0) scale(1)';
      }
    }, 1000);
  }, []);

  // Handle WhatsApp click
  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const exploreLinks = [
    { icon: Home, text: 'HOME', href: '/' },
    { icon: Info, text: 'ABOUT US', href: '/resort/about' },
    { icon: FileText, text: 'TERMS AND CONDITIONS', href: '/terms' },
    { icon: Shield, text: 'PRIVACY POLICY', href: '/privacy' },
  ];

  return (
    <footer 
      ref={footerRef}
      className="relative overflow-hidden rounded-lg bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white pt-16 pb-8 px-4 md:px-8 lg:px-16"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-30"></div>
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-600 rounded-full blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-600 rounded-full blur-3xl opacity-10 animate-pulse"></div>
      
      {/* Floating WhatsApp Button */}
      <button
        ref={whatsappBtnRef}
        onClick={handleWhatsAppClick}
        className="fixed left-4 bottom-8 md:left-6 md:bottom-10 z-50 group"
        style={{ opacity: 0, transform: 'translateX(-100px) scale(0.5)' }}
        aria-label="Chat with us on WhatsApp"
      >
        <div className="relative">
          {/* Pulsing background effect */}
          <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20 group-hover:opacity-30"></div>
          
          {/* Main button */}
          <div className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-2xl group-hover:shadow-green-500/50 transform group-hover:scale-110 transition-all duration-300">
            <MessageCircle className="w-8 h-8 md:w-9 md:h-9 text-white" />
            
            {/* WhatsApp text badge */}
            <div className="absolute -top-2 -right-2 bg-white text-green-600 text-xs font-bold px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-300 whitespace-nowrap">
              Chat with us
            </div>
          </div>
          
          {/* Tooltip on hover */}
          <div className="absolute left-full ml-3 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white text-sm px-3 py-2 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
            Click to open WhatsApp
            <div className="absolute top-1/2 right-full -translate-y-1/2 border-8 border-transparent border-r-gray-800"></div>
          </div>
        </div>
      </button>

      {/* WhatsApp chat bubble animation */}
      <div className="fixed left-20 bottom-20 opacity-30 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="flex items-center space-x-2">
          <div className="bg-green-500 text-white text-xs px-3 py-2 rounded-2xl rounded-bl-none animate-bounce">
            Hi! 👋
          </div>
          <Smartphone className="w-4 h-4 text-green-400 animate-pulse" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-16">
          {/* CONTACT US Section */}
          <div 
            ref={contactRef} 
            className="space-y-6"
            style={{ opacity: 0, transform: 'translateY(30px)' }}
          >
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent inline-block">
              CONTACT US
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-cyan-200 mb-2">CHILI PILLI RESORT</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Survey 979/5, 987/4, 987/5<br />
                    Chinnigiripalli village<br />
                    Thymadurgam post<br />
                    Shoolagiri Taluk<br />
                    Krishnagiri District<br />
                    Tamilnadu - 635119<br />
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-gradient-to-br from-green-600 to-emerald-500 rounded-xl shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
                    P. 8550000366
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-gradient-to-br from-purple-600 to-pink-500 rounded-xl shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <a 
                    href="mailto:info@chilipili.com"
                    className="text-xl font-semibold text-white hover:text-cyan-300 transition-colors duration-300 hover:underline"
                  >
                    Mail: info@chilipili.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* EXPLORE Section */}
          <div 
            ref={exploreRef} 
            className="space-y-8"
            style={{ opacity: 0, transform: 'translateY(30px)' }}
          >
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-300 bg-clip-text text-transparent inline-block">
              EXPLORE
            </h2>
            
            <div className="relative">
              <div 
                ref={dividerRef}
                className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-8"
              ></div>
              
              <div className="space-y-4">
                {exploreLinks.map((link, index) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={index}
                      ref={el => linksRef.current[index] = el}
                      href={link.href}
                      className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 
                               border border-gray-700 hover:border-cyan-500/50 shadow-lg hover:shadow-cyan-500/20 
                               transition-all duration-300 group cursor-pointer"
                      style={{ opacity: 0, transform: 'translateX(-20px)' }}
                    >
                      <div className="p-2 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg group-hover:from-cyan-600 group-hover:to-blue-600 transition-all duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="flex-1 font-medium text-gray-200 group-hover:text-white transition-colors duration-300">
                        {link.text}
                      </span>
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 group-hover:translate-x-2 transition-all duration-300" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="pt-8 border-t border-gray-700/50">
          <div 
            ref={copyrightRef}
            className="text-center"
            style={{ opacity: 0, transform: 'translateY(20px)' }}
          >
            <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 mb-4">
              <div className="flex items-center gap-2 text-gray-400">
                <Copyright className="w-5 h-5" />
                <span className="font-medium">Copyright 2025</span>
              </div>
              <div className="hidden md:block text-gray-600">|</div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                  Chili Pili Resort
                </span>
                <Heart className="w-5 h-5 text-red-500 animate-pulse" />
              </div>
            </div>
            
            <p className="text-gray-500 text-sm">
              All rights reserved. Designed with passion and precision.
            </p>
            <p className="text-gray-600 text-xs mt-2">
              Need help? Click the WhatsApp button to chat with us instantly!
            </p>
          </div>
        </div>

        {/* Floating decorative elements */}
        <div className="absolute top-1/4 left-4 w-2 h-2 bg-cyan-400 rounded-full animate-bounce" 
             style={{ animationDelay: '0s', animationDuration: '2s' }}></div>
        <div className="absolute top-1/3 right-8 w-3 h-3 bg-purple-400 rounded-full animate-bounce"
             style={{ animationDelay: '0.5s', animationDuration: '2.5s' }}></div>
        <div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-bounce"
             style={{ animationDelay: '1s', animationDuration: '3s' }}></div>
      </div>
    </footer>
  );
};

export default Footer;