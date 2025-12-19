import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  FileText,
  Calendar,
  CreditCard,
  X,
  Users,
  Home,
  Clock,
  AlertCircle,
  Camera,
  Wine,
  PawPrint,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Flag,
  Lock,
  Eye,
  Ban,
  BookOpen,
  Handshake
} from 'lucide-react';
import Footer from '../components/Footer';

const Terms = () => {
  const [activeSection, setActiveSection] = useState(null);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const termsSections = [
    {
      id: 'general',
      title: 'General',
      icon: <Shield className="w-5 h-5" />,
      content: `By accessing, booking, or staying at Chili Pili Resort, guests agree to comply with these Terms & Conditions. The management reserves the right to modify these terms at any time without prior notice.`
    },
    {
      id: 'booking',
      title: 'Booking & Confirmation',
      icon: <Calendar className="w-5 h-5" />,
      content: `All bookings are subject to availability. A booking is confirmed only after receipt of the required advance payment. Guests must provide valid government-issued photo ID at the time of check-in. The primary guest must be at least 18 years old.`
    },
    {
      id: 'checkin',
      title: 'Check-in & Check-out',
      icon: <Clock className="w-5 h-5" />,
      content: `Check-in time: As per resort policy (to be confirmed at booking). Check-out time: As per resort policy. Early check-in or late check-out is subject to availability and may incur additional charges.`
    },
    {
      id: 'payment',
      title: 'Payment Policy',
      icon: <CreditCard className="w-5 h-5" />,
      content: `Advance payment may be required to confirm the booking. Full payment must be completed before or at the time of check-in. Any additional services availed during the stay must be settled before check-out.`
    },
    {
      id: 'cancellation',
      title: 'Cancellation & Refund Policy',
      icon: <X className="w-5 h-5" />,
      content: `Cancellation policies vary depending on the booking type and season. Advance payments are non-refundable, unless explicitly mentioned at the time of booking. No refunds will be issued for early check-outs or unused services.`
    },
    {
      id: 'conduct',
      title: 'Guest Conduct & Responsibility',
      icon: <Users className="w-5 h-5" />,
      content: `Guests are expected to behave respectfully toward other guests, staff, and property. Any damage to resort property will be charged to the guest. Loud music, parties, or disruptive behavior are not permitted beyond permitted hours. Illegal activities, including substance abuse, are strictly prohibited.`
    },
    {
      id: 'facilities',
      title: 'Use of Resort Facilities',
      icon: <Home className="w-5 h-5" />,
      content: `Use of amenities such as swimming pool, activity areas, restaurant, and common spaces is at the guest's own risk. Children must be supervised by adults at all times. The resort is not responsible for injuries caused due to negligence or misuse of facilities.`
    },
    {
      id: 'safety',
      title: 'Safety & Security',
      icon: <AlertCircle className="w-5 h-5" />,
      content: `The resort provides basic security arrangements, but guests are responsible for their personal belongings. The management is not liable for loss, theft, or damage of valuables. Guests are advised to follow all safety instructions displayed on the premises.`
    },
    {
      id: 'food',
      title: 'Food & Beverages',
      icon: <Wine className="w-5 h-5" />,
      content: `Outside food and beverages may be restricted. Alcohol consumption is permitted only in designated areas and as per local laws. The resort reserves the right to refuse service to intoxicated guests.`
    },
    {
      id: 'pets',
      title: 'Pets Policy',
      icon: <PawPrint className="w-5 h-5" />,
      content: `Pets are allowed only if explicitly approved at the time of booking. Guests are fully responsible for their pets and any damage caused by them.`
    },
    {
      id: 'forcemajeure',
      title: 'Force Majeure',
      icon: <Flag className="w-5 h-5" />,
      content: `The resort shall not be liable for cancellations or disruptions caused by events beyond control, including natural disasters, government restrictions, or unforeseen circumstances.`
    },
    {
      id: 'photography',
      title: 'Photography & Media',
      icon: <Camera className="w-5 h-5" />,
      content: `The resort may capture photographs or videos for promotional purposes. Guests who do not wish to appear in such media must inform the management in advance.`
    },
    {
      id: 'admission',
      title: 'Right to Admission',
      icon: <Ban className="w-5 h-5" />,
      content: `Chili Pili Resort reserves the right to deny admission or evict guests who violate resort rules or engage in inappropriate behavior without any refund.`
    },
    {
      id: 'governance',
      title: 'Governing Law',
      icon: <Scale className="w-5 h-5" />,
      content: `All disputes are subject to the jurisdiction of Krishnagiri District, Tamil Nadu, and governed by Indian law.`
    }
  ];

  const importantPoints = [
    { icon: <CheckCircle2 className="w-5 h-5 text-green-500" />, text: 'Valid government ID required at check-in' },
    { icon: <AlertTriangle className="w-5 h-5 text-amber-500" />, text: 'Primary guest must be 18+ years old' },
    { icon: <Lock className="w-5 h-5 text-blue-500" />, text: 'Advance payment required for confirmation' },
    { icon: <Eye className="w-5 h-5 text-purple-500" />, text: 'Personal belongings are guest responsibility' },
    { icon: <BookOpen className="w-5 h-5 text-indigo-500" />, text: 'Read all safety instructions carefully' },
    { icon: <Handshake className="w-5 h-5 text-emerald-500" />, text: 'Respect other guests and property' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const fadeInUp = {
    initial: { y: 30, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.6 }
  };

  const scaleIn = {
    initial: { scale: 0.9, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { duration: 0.4 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-gray-100">
      {/* Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white"
      >
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-block mb-4"
              >
                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-2xl">
                  <Shield className="w-10 h-10 text-emerald-300" />
                  <h1 className="text-3xl md:text-4xl font-bold">Terms & Conditions</h1>
                </div>
              </motion.div>
              <p className="text-emerald-100 text-lg">Chili Pili Resort - Official Policies</p>
            </div>
            
            <motion.div
              {...scaleIn}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20"
            >
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="w-6 h-6 text-emerald-300" />
                <div>
                  <h3 className="font-bold text-lg">Resort Address</h3>
                  <p className="text-sm text-emerald-100">Survey No: 979/5, 987/4, 987/5</p>
                  <p className="text-sm text-emerald-100">Chinnigiripalli Village, Tamil Nadu – 635119</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Important Points */}
        <motion.div
          {...fadeInUp}
          className="mb-12"
        >
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 md:p-8 border-2 border-amber-200 shadow-lg">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <AlertCircle className="w-7 h-7 text-amber-600" />
              Key Points to Remember
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {importantPoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm"
                >
                  {point.icon}
                  <span className="text-gray-700 font-medium">{point.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Terms Navigation */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <motion.div
            {...scaleIn}
            className="lg:w-1/4"
          >
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" />
                Quick Navigation
              </h3>
              <div className="space-y-2">
                {termsSections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => {
                      setActiveSection(activeSection === section.id ? null : section.id);
                      const element = document.getElementById(section.id);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }}
                    className={`w-full text-left p-3 rounded-lg transition-all duration-200 flex items-center gap-3 ${
                      activeSection === section.id
                        ? 'bg-emerald-50 text-emerald-700 border-l-4 border-emerald-500'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${activeSection === section.id ? 'bg-emerald-100' : 'bg-gray-100'}`}>
                      {section.icon}
                    </div>
                    <span className="font-medium">{section.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Terms Content */}
          <div className="lg:w-3/4">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              {termsSections.map((section, index) => (
                <motion.div
                  key={section.id}
                  id={section.id}
                  variants={itemVariants}
                  className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200"
                >
                  <button
                    onClick={() => setActiveSection(activeSection === section.id ? null : section.id)}
                    className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-3 rounded-xl">
                        {React.cloneElement(section.icon, { className: "w-6 h-6 text-white" })}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                        <div className="text-sm text-emerald-600 font-medium mt-1">
                          Section {index + 1} of {termsSections.length}
                        </div>
                      </div>
                    </div>
                    {activeSection === section.id ? (
                      <ChevronUp className="w-5 h-5 text-gray-500" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500" />
                    )}
                  </button>

                  <AnimatePresence>
                    {activeSection === section.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-6 pt-0">
                          <div className="border-t border-gray-200 pt-6">
                            <p className="text-gray-700 leading-relaxed">{section.content}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>

            {/* Acceptance Section */}
            <motion.div
              {...fadeInUp}
              className="mt-12 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-8 border-2 border-emerald-200 shadow-lg"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-3 rounded-xl">
                  <CheckCircle2 className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">Acceptance of Terms</h3>
                  <p className="text-gray-600">By proceeding with your booking, you acknowledge and accept these terms</p>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <input
                  type="checkbox"
                  id="acceptTerms"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-500"
                />
                <label htmlFor="acceptTerms" className="text-gray-700">
                  I have read, understood, and agree to abide by all the Terms & Conditions of Chili Pili Resort
                </label>
              </div>

              <button
                onClick={() => {
                  if (acceptedTerms) {
                    alert('Thank you for accepting our Terms & Conditions!');
                  } else {
                    alert('Please accept the Terms & Conditions to proceed.');
                  }
                }}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                  acceptedTerms
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-600 hover:to-teal-600'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {acceptedTerms ? 'Proceed to Booking' : 'Please Accept Terms to Continue'}
              </button>
            </motion.div>
          </div>
        </div>

        {/* Contact Information */}
        <motion.div
          {...fadeInUp}
          className="mt-16"
        >
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-2xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-3">Contact Information</h2>
              <p className="text-gray-300">For any queries or clarifications, please contact:</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-white p-3 rounded-xl">
                    <Phone className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-sm text-emerald-200">Phone Support</div>
                    <div className="text-xl font-bold">+91 8550000366</div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm">
                  Available 24/7 for bookings and support
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-white p-3 rounded-xl">
                    <Mail className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-sm text-emerald-200">Email Support</div>
                    <div className="text-lg font-bold">info@chilipili.com</div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm">
                  Response within 2-4 hours
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-white p-3 rounded-xl">
                    <MapPin className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-sm text-emerald-200">Office Address</div>
                    <div className="text-sm font-bold">Chili Pili Resort Management</div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm">
                  Survey No: 979/5, 987/4, 987/5, Tamil Nadu – 635119
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border-2 border-amber-200"
        >
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-8 h-8 text-amber-600 flex-shrink-0" />
            <div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">Important Disclaimer</h4>
              <p className="text-gray-700">
                These Terms & Conditions are subject to change without prior notice. The latest version will always be available on our website and at the resort reception. In case of any discrepancy between translated versions, the English version shall prevail.
              </p>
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
        className="fixed bottom-8 right-8 bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 z-40"
      >
        <ChevronUp className="w-6 h-6" />
      </motion.button>

      {/* Footer */}
      <div className="mt-16">
        <Footer />
      </div>
    </div>
  );
};

export default Terms;