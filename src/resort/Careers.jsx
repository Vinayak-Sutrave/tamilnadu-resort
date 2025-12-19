import React, { useState, useRef, useEffect } from 'react';
import { Upload, User, Mail, Phone, Calendar, MapPin, Briefcase, Send, FileText, CheckCircle, ChevronUp } from 'lucide-react';
import gsap from 'gsap';
import { Link } from 'react-router-dom';

const Careers = () => {

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    mobile: '',
    email: '',
    dob: '',
    address: '',
    city: '',
    state: '',
    gender: 'male',
    maritalStatus: 'unmarried',
    currentlyEmployed: false,
    position: '',
    photo: null,
    governmentId: null
  });

  const formRef = useRef(null);
  const titleRef = useRef(null);
  const fieldsRef = useRef([]);

  useEffect(() => {
    // Animate form entrance
    gsap.fromTo(
      titleRef.current,
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );

    gsap.fromTo(
      formRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 1, delay: 0.2, ease: 'power3.out' }
    );

    // Stagger animation for form fields
    gsap.fromTo(
      fieldsRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.5,
        ease: 'power2.out'
      }
    );
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : type === 'file' ? files[0] : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Animate submit button
    const submitButton = e.target.querySelector('button[type="submit"]');
    gsap.to(submitButton, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        // Show success animation
        gsap.to(submitButton, {
          backgroundColor: '#10B981',
          duration: 0.5
        });
        
        // Here you would typically submit the form data
        console.log('Form submitted:', formData);
        alert('Application submitted successfully!');
      }
    });
  };

  const positions = [
    'Software Engineer',
    'Product Manager',
    'UX Designer',
    'Data Analyst',
    'Marketing Specialist',
    'Sales Executive',
    'Operations Manager',
    'Customer Support'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-2">
            <Link
            to="/"
            className="flex items-center gap-3 text-2xl font-bold"
          >
            <img
              src="/website_logo.png"
              alt="Chilli Pilli Resort logo"
              className="w-10 h-10 object-contain"
            />
            <span className="leading-tight">
              Chilli Pilli Resort
            </span>
          </Link>

          </div>
          <p className="text-gray-500 mt-2">Please fill up the below form to apply for a job</p>
          <div className="w-24 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl p-6 md:p-8 space-y-6"
        >
          {/* Personal Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div ref={el => fieldsRef.current[0] = el}>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <User className="w-4 h-4" />
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none"
                required
              />
            </div>

            <div ref={el => fieldsRef.current[1] = el}>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none"
                required
              />
            </div>

            <div ref={el => fieldsRef.current[2] = el}>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Phone className="w-4 h-4" />
                10 digits mobile
              </label>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                pattern="[0-9]{10}"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none"
                required
              />
            </div>

            <div ref={el => fieldsRef.current[3] = el}>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Enter Your Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none"
                required
              />
            </div>

            <div ref={el => fieldsRef.current[4] = el}>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Enter Your DOB
              </label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none"
                required
              />
            </div>

            <div ref={el => fieldsRef.current[5] = el}>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none"
                required
              />
            </div>

            <div ref={el => fieldsRef.current[6] = el}>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                City
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none"
                required
              />
            </div>

            <div ref={el => fieldsRef.current[7] = el}>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                State
              </label>
              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none"
                required
              />
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-8"></div>

          {/* Gender and Marital Status */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div ref={el => fieldsRef.current[8] = el}>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Gender
              </label>
              <div className="space-x-4">
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    name="gender"
                    value="male"
                    checked={formData.gender === 'male'}
                    onChange={handleChange}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2">Male</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    name="gender"
                    value="female"
                    checked={formData.gender === 'female'}
                    onChange={handleChange}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2">Female</span>
                </label>
              </div>
            </div>

            <div ref={el => fieldsRef.current[9] = el}>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Marital Status
              </label>
              <div className="space-x-4">
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    name="maritalStatus"
                    value="married"
                    checked={formData.maritalStatus === 'married'}
                    onChange={handleChange}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2">Married</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    name="maritalStatus"
                    value="unmarried"
                    checked={formData.maritalStatus === 'unmarried'}
                    onChange={handleChange}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2">Unmarried</span>
                </label>
              </div>
            </div>

            <div ref={el => fieldsRef.current[10] = el} className="flex items-center">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  name="currentlyEmployed"
                  checked={formData.currentlyEmployed}
                  onChange={handleChange}
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm font-semibold text-gray-700">
                  Currently employed
                </span>
              </label>
            </div>
          </div>

          {/* Apply for Position */}
          <div ref={el => fieldsRef.current[11] = el}>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Apply for Position
            </label>
            <select
              name="position"
              value={formData.position}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none appearance-none bg-white"
              required
            >
              <option value="">Select a position</option>
              {positions.map((pos, index) => (
                <option key={index} value={pos.toLowerCase().replace(/\s+/g, '-')}>
                  {pos}
                </option>
              ))}
            </select>
          </div>

          {/* File Uploads */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div ref={el => fieldsRef.current[12] = el}>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Upload className="w-4 h-4" />
                Upload Photo (MAX 100KB)
              </label>
              <div className="relative">
                <input
                  type="file"
                  name="photo"
                  onChange={handleChange}
                  accept="image/*"
                  className="hidden"
                  id="photo-upload"
                />
                <label
                  htmlFor="photo-upload"
                  className="flex items-center justify-center px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all duration-300"
                >
                  <span className="text-gray-600">
                    {formData.photo ? formData.photo.name : 'Choose File'}
                  </span>
                </label>
              </div>
            </div>

            <div ref={el => fieldsRef.current[13] = el}>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Government ID (MAX 100KB)
              </label>
              <div className="relative">
                <input
                  type="file"
                  name="governmentId"
                  onChange={handleChange}
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="hidden"
                  id="id-upload"
                />
                <label
                  htmlFor="id-upload"
                  className="flex items-center justify-center px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all duration-300"
                >
                  <span className="text-gray-600">
                    {formData.governmentId ? formData.governmentId.name : 'Choose File'}
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            <button
              type="submit"
              className="w-full bg-gradient-to-r cursor-pointer from-blue-600 to-blue-700 text-white font-semibold py-4 px-6 rounded-lg hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Submit Application
            </button>
            <p className="text-sm text-gray-500 text-center mt-3 italic">
              No OTP will be sent to the mentioned mobile number to confirm the application
            </p>
          </div>
        </form>

        {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-gradient-to-r cursor-pointer from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 z-40 animate-pulse-glow"
        aria-label="Back to top"
      >
        <ChevronUp className="w-6 h-6" />
      </button>

        {/* Footer Note */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p className="flex items-center justify-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-500" />
            Your application is secure and confidential
          </p>
        </div>
      </div>
    </div>
  )
}

export default Careers