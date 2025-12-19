import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Mail, User, Smartphone, Calendar, MessageSquare, CheckCircle, XCircle, ChevronUp } from 'lucide-react';
import gsap from 'gsap';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    tour: '',
    complimentary: '',
    message: '',
    contactMethod: ''
  });

  const [toast, setToast] = useState({
    show: false,
    message: '',
    type: 'success' // 'success' or 'error'
  });

  const formRef = useRef(null);
  const infoRef = useRef(null);
  const headingRef = useRef(null);
  const toastRef = useRef(null);

  // Initialize form data
  useEffect(() => {
    // Load form data from localStorage if exists
    const savedData = localStorage.getItem('mangoMistFormData');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  // GSAP animations on component mount
  useEffect(() => {
    gsap.fromTo(
      headingRef.current,
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );

    gsap.fromTo(
      infoRef.current,
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, delay: 0.2, ease: 'power3.out' }
    );

    gsap.fromTo(
      formRef.current,
      { x: 50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, delay: 0.4, ease: 'power3.out' }
    );
  }, []);

  // Toast animation
  useEffect(() => {
    if (toast.show && toastRef.current) {
      gsap.fromTo(
        toastRef.current,
        { y: -100, opacity: 0 },
        { 
          y: 20, 
          opacity: 1, 
          duration: 0.5, 
          ease: 'back.out(1.7)',
          onComplete: () => {
            setTimeout(() => {
              gsap.to(toastRef.current, {
                y: -100,
                opacity: 0,
                duration: 0.5,
                ease: 'power2.in',
                onComplete: () => {
                  setToast(prev => ({ ...prev, show: false }));
                }
              });
            }, 3000);
          }
        }
      );
    }
  }, [toast]);

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    
    if (type === 'radio') {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    // Save to localStorage
    localStorage.setItem('mangoMistFormData', JSON.stringify({
      ...formData,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.phone) {
      showToast('Please fill in all required fields', 'error');
      return;
    }

    // Animation on submit
    gsap.to('.submit-btn', {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        showToast('Enquiry submitted successfully! We will contact you soon.', 'success');
        clearForm();
      }
    });
  };

  const showToast = (message, type = 'success') => {
    setToast({
      show: true,
      message,
      type
    });
  };

  const clearForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      tour: '',
      complimentary: '',
      message: '',
      contactMethod: ''
    });
    
    // Clear from localStorage
    localStorage.removeItem('mangoMistFormData');
    
    // Animate form clearing
    gsap.to(formRef.current, {
      scale: 0.98,
      duration: 0.2,
      yoyo: true,
      repeat: 1
    });
  };

  const handleVirtualTourClick = () => {
    showToast('Redirecting to virtual tour...', 'success');
    // In real app: window.open('https://mangoklist.com', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-12 px-4 sm:px-6 lg:px-8 relative">
      {/* Toast Notification */}
      {toast.show && (
        <div
          ref={toastRef}
          className={`fixed top-0 left-1/2 transform -translate-x-1/2 z-50 flex items-center space-x-3 px-6 py-4 rounded-xl shadow-2xl ${
            toast.type === 'success' 
              ? 'bg-gradient-to-r from-green-500 to-emerald-600' 
              : 'bg-gradient-to-r from-red-500 to-rose-600'
          } text-white font-medium`}
        >
          {toast.type === 'success' ? (
            <CheckCircle className="animate-pulse" size={24} />
          ) : (
            <XCircle className="animate-pulse" size={24} />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Contact Label */}
      <div className="text-center mb-12" ref={headingRef}>
        <h1 className="text-5xl font-bold text-amber-900 mb-4">Contact Us</h1>
        <div className="w-32 h-1.5 bg-amber-600 mx-auto rounded-full"></div>
        <p className="text-amber-700 mt-4 text-lg">Get in touch with Chili Pili Resort</p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column - Contact Information */}
        <div ref={infoRef}>
          <div className="bg-white rounded-3xl shadow-2xl p-8 hover:shadow-amber-200/50 transition-shadow duration-300">
            <div className="mb-10">
              <h2 className="text-3xl font-bold text-amber-800 mb-6 flex items-center">
                <MapPin className="mr-3" size={32} />
                Visit Us
              </h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-amber-100 p-3 rounded-2xl mr-4">
                    <MapPin className="text-amber-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Chili Pili Resort</h3>
                    <p className="text-gray-600 mt-1">
                      Survey 979/5, 987/4, 987/5<br />
                      Chinnigiripalli village<br />
                      Thymadurgam post<br />
                      Shoolagiri Taluk<br />
                      Krishnagiri District<br />
                      Tamilnadu - 635119<br />
                    </p>
                  </div>
                </div>

                <div className="flex items-center mt-6">
                  <div className="bg-amber-100 p-3 rounded-2xl mr-4">
                    <Phone className="text-amber-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Phone</h3>
                    <p className="text-gray-600 mt-1 text-xl font-medium">+91 8550000366</p>
                  </div>
                </div>

                <div className="flex items-center mt-6">
                  <div className="bg-amber-100 p-3 rounded-2xl mr-4">
                    <Mail className="text-amber-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Email</h3>
                    <a 
                      href="mailto:info@chilipili.com" 
                      className="text-amber-600 hover:text-amber-800 transition-colors text-lg"
                    >
                      info@chilipili.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-amber-100">
              <h3 className="text-2xl font-bold text-amber-800 mb-4">Business Hours</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-medium">9:00 AM - 8:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday - Sunday</span>
                  <span className="font-medium">8:00 AM - 9:00 PM</span>
                </li>
              </ul>
            </div>

            <div className="mt-10 bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-2xl">
              <h3 className="text-xl font-bold text-amber-800 mb-3">Virtual Tour</h3>
              <p className="text-gray-600 mb-4">
                Pre-visit Chili Pili Resort for a virtual tour to plan your perfect getaway!
              </p>
              <button 
                onClick={handleVirtualTourClick}
                className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                Explore Virtual Tour
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Contact Form */}
        <div ref={formRef}>
          <div className="bg-white rounded-3xl shadow-2xl p-8 hover:shadow-amber-200/50 transition-shadow duration-300">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-amber-800">Send Your Enquiry</h2>
              <button
                onClick={clearForm}
                className="text-amber-600 hover:text-amber-800 text-sm font-medium px-3 py-1 border border-amber-300 rounded-lg hover:bg-amber-50 transition-colors"
              >
                Clear Form
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <label className="flex items-center text-gray-700 font-medium mb-2">
                  <User className="mr-2" size={20} />
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="space-y-1">
                <label className="flex items-center text-gray-700 font-medium mb-2">
                  <Smartphone className="mr-2" size={20} />
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none"
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="space-y-1">
                <label className="flex items-center text-gray-700 font-medium mb-2">
                  <Mail className="mr-2" size={20} />
                  Email ID *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none"
                  placeholder="Enter your email address"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center">
                  <Calendar className="mr-2 text-amber-600" size={20} />
                  <span className="text-gray-700 font-medium">
                    Would you like to explore the Resort?
                  </span>
                </div>
                <div className="flex space-x-6">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="tour"
                      value="yes"
                      checked={formData.tour === 'yes'}
                      onChange={handleInputChange}
                      className="h-5 w-5 text-amber-600 focus:ring-amber-500 border-amber-300"
                    />
                    <span className="ml-2 text-gray-700">Yes, I'd like a virtual tour</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="tour"
                      value="no"
                      checked={formData.tour === 'no'}
                      onChange={handleInputChange}
                      className="h-5 w-5 text-amber-600 focus:ring-amber-500 border-amber-300"
                    />
                    <span className="ml-2 text-gray-700">Not now</span>
                  </label>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center">
                  <span className="text-gray-700 font-medium">
                    Complimentary Drink/Snack Provided?
                  </span>
                </div>
                <div className="flex space-x-6">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="complimentary"
                      value="yes"
                      checked={formData.complimentary === 'yes'}
                      onChange={handleInputChange}
                      className="h-5 w-5 text-amber-600 focus:ring-amber-500 border-amber-300"
                    />
                    <span className="ml-2 text-gray-700">Yes</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="complimentary"
                      value="no"
                      checked={formData.complimentary === 'no'}
                      onChange={handleInputChange}
                      className="h-5 w-5 text-amber-600 focus:ring-amber-500 border-amber-300"
                    />
                    <span className="ml-2 text-gray-700">No</span>
                  </label>
                </div>
              </div>

              <div className="space-y-1">
                <label className="flex items-center text-gray-700 font-medium mb-2">
                  <MessageSquare className="mr-2" size={20} />
                  How may we serve you?
                </label>
                <textarea
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none"
                  placeholder="Tell us about your requirements..."
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center">
                  <span className="text-gray-700 font-medium">Preferred Contact Method</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="flex items-center justify-center p-4 border border-amber-200 rounded-xl hover:border-amber-400 cursor-pointer transition-colors">
                    <input
                      type="radio"
                      name="contactMethod"
                      value="call"
                      checked={formData.contactMethod === 'call'}
                      onChange={handleInputChange}
                      className="h-5 w-5 text-amber-600 focus:ring-amber-500 border-amber-300"
                    />
                    <span className="ml-2 text-gray-700">Call at Earliest</span>
                  </label>
                  <label className="flex items-center justify-center p-4 border border-amber-200 rounded-xl hover:border-amber-400 cursor-pointer transition-colors">
                    <input
                      type="radio"
                      name="contactMethod"
                      value="business"
                      checked={formData.contactMethod === 'business'}
                      onChange={handleInputChange}
                      className="h-5 w-5 text-amber-600 focus:ring-amber-500 border-amber-300"
                    />
                    <span className="ml-2 text-gray-700">Business Hours</span>
                  </label>
                  <label className="flex items-center justify-center p-4 border border-amber-200 rounded-xl hover:border-amber-400 cursor-pointer transition-colors">
                    <input
                      type="radio"
                      name="contactMethod"
                      value="email"
                      checked={formData.contactMethod === 'email'}
                      onChange={handleInputChange}
                      className="h-5 w-5 text-amber-600 focus:ring-amber-500 border-amber-300"
                    />
                    <span className="ml-2 text-gray-700">Email Only</span>
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-amber-100">
                <div className="flex items-center justify-between mb-6">
                  <div className="text-sm text-gray-500">
                    Fields marked with * are required
                  </div>
                  <div className="text-sm text-amber-600">
                    {Object.values(formData).filter(val => val !== '').length} of 7 fields filled
                  </div>
                </div>
                <button
                  type="submit"
                  className="submit-btn cursor-pointer w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold py-4 px-6 rounded-xl text-lg hover:from-amber-700 hover:to-orange-700 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-amber-300/50"
                >
                  SUBMIT ENQUIRY
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-gradient-to-r cursor-pointer from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 z-40 animate-pulse-glow"
        aria-label="Back to top"
      >
        <ChevronUp className="w-6 h-6" />
      </button>

    </div>
  );
};

export default Contact;