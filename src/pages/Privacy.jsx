import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Lock,
  Eye,
  EyeOff,
  FileText,
  Mail,
  Phone,
  Clock,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  CheckCircle2,
  Users,
  Database,
  Globe,
  Key,
  ShieldCheck,
  ShieldAlert,
  Search,
  Trash2,
  Download,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  BookOpen,
  MessageSquare,
  Calendar,
  MapPin,
  Heart,
  Sparkles,
  Zap
} from 'lucide-react';
import Footer from '../components/Footer';

const Privacy = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [showCookieBanner, setShowCookieBanner] = useState(true);

  // Animation variants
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
        type: "spring",
        stiffness: 100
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

  const privacySections = [
    {
      id: 'overview',
      title: 'Privacy At a Glance',
      icon: <Eye className="w-5 h-5" />,
      color: 'from-blue-500 to-cyan-500',
      content: `Your privacy is critically important to us. At Chili Pili Resort, we have a few fundamental principles:
      
      • We don't ask for personal information unless we truly need it
      • We don't share your personal information except to comply with the law
      • We don't store personal information on our servers unless required
      
      This Privacy Policy describes how we collect, use, and handle your personal information when you use our website and services.`
    },
    {
      id: 'collection',
      title: 'Information We Collect',
      icon: <Database className="w-5 h-5" />,
      color: 'from-purple-500 to-pink-500',
      content: `We collect information to provide better services to all our users. The information we collect includes:

      • Personal Information: Name, email address, phone number when you make a booking
      • Booking Details: Dates of stay, number of guests, special requests
      • Payment Information: Processed securely through payment gateways (we don't store full card details)
      • Technical Information: IP address, browser type, device information for security and analytics
      • Usage Data: How you interact with our website and services`
    },
    {
      id: 'usage',
      title: 'How We Use Your Information',
      icon: <Zap className="w-5 h-5" />,
      color: 'from-amber-500 to-orange-500',
      content: `We use the information we collect for the following purposes:

      1. To process and manage your bookings
      2. To communicate with you about your reservations
      3. To provide customer support
      4. To improve our website and services
      5. To send important updates and promotional offers (with your consent)
      6. To ensure the security of our systems
      7. To comply with legal obligations
      
      We will never sell your personal information to third parties.`
    },
    {
      id: 'security',
      title: 'Data Security',
      icon: <ShieldCheck className="w-5 h-5" />,
      color: 'from-green-500 to-emerald-500',
      content: `We implement appropriate technical and organizational measures to protect your personal data:

      • Encryption of sensitive data during transmission (SSL/TLS)
      • Regular security assessments and updates
      • Access controls and authentication mechanisms
      • Secure payment processing through PCI-DSS compliant gateways
      • Regular backups and disaster recovery plans
      
      While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee absolute security.`
    },
    {
      id: 'cookies',
      title: 'Cookies & Tracking',
      icon: <Search className="w-5 h-5" />,
      color: 'from-red-500 to-rose-500',
      content: `We use cookies and similar tracking technologies to:

      • Remember your preferences and settings
      • Analyze website traffic and usage patterns
      • Provide personalized content and advertisements
      • Enhance your browsing experience

      Types of cookies we use:
      • Essential cookies: Required for basic site functionality
      • Analytics cookies: Help us understand how visitors interact with our site
      • Marketing cookies: Used to deliver relevant advertisements

      You can control cookies through your browser settings.`
    },
    {
      id: 'rights',
      title: 'Your Rights',
      icon: <Key className="w-5 h-5" />,
      color: 'from-indigo-500 to-purple-500',
      content: `You have the right to:

      1. Access your personal information
      2. Correct inaccurate or incomplete data
      3. Request deletion of your personal data
      4. Restrict or object to processing
      5. Data portability
      6. Withdraw consent at any time
      
      To exercise these rights, please contact us using the information below. We will respond within 30 days.`
    },
    {
      id: 'sharing',
      title: 'Third-Party Sharing',
      icon: <Users className="w-5 h-5" />,
      color: 'from-teal-500 to-cyan-500',
      content: `We may share your information with:

      • Payment processors to complete transactions
      • Service providers who assist in our operations
      • Legal authorities when required by law
      • Professional advisors (lawyers, accountants)
      
      We ensure that all third parties respect the security of your personal data and treat it in accordance with the law. We only permit them to process your personal data for specified purposes.`
    },
    {
      id: 'retention',
      title: 'Data Retention',
      icon: <Clock className="w-5 h-5" />,
      color: 'from-gray-600 to-slate-700',
      content: `We retain your personal data only for as long as necessary:

      • Booking information: 7 years for tax and legal purposes
      • Customer service communications: 3 years
      • Website analytics: 26 months
      • Marketing consents: Until withdrawn
      
      After the retention period, we will securely delete or anonymize your data.`
    }
  ];

  const privacyPrinciples = [
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'Data Minimization',
      description: 'We only collect what we need',
      color: 'bg-blue-100 text-blue-700'
    },
    {
      icon: <EyeOff className="w-6 h-6" />,
      title: 'Transparency',
      description: 'Clear communication about data use',
      color: 'bg-purple-100 text-purple-700'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Security First',
      description: 'Robust protection measures',
      color: 'bg-green-100 text-green-700'
    },
    {
      icon: <Trash2 className="w-6 h-6" />,
      title: 'Your Control',
      description: 'Manage your data anytime',
      color: 'bg-red-100 text-red-700'
    },
    {
      icon: <Download className="w-6 h-6" />,
      title: 'Accessibility',
      description: 'Easy data access and export',
      color: 'bg-amber-100 text-amber-700'
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: 'Continuous Improvement',
      description: 'Regular policy updates',
      color: 'bg-indigo-100 text-indigo-700'
    }
  ];

  const contactMethods = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email Us',
      details: 'privacy@chilipili.com',
      action: 'mailto:privacy@chilipili.com',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Call Us',
      details: '+91 8550000366',
      action: 'tel:+918550000366',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Write to Us',
      details: 'Chili Pili Resort, Tamil Nadu – 635119',
      action: '#address',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  useEffect(() => {
    // Check if user has accepted cookies
    const cookieAccepted = localStorage.getItem('cookiesAccepted');
    if (cookieAccepted) {
      setShowCookieBanner(false);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookiesAccepted', 'true');
    setShowCookieBanner(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50">
      {/* Cookie Banner */}
      <AnimatePresence>
        {showCookieBanner && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-gray-900 to-gray-800 text-white p-4 z-50 shadow-2xl"
          >
            <div className="container mx-auto px-4">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                  <div>
                    <p className="font-medium">We use cookies to enhance your experience</p>
                    <p className="text-sm text-gray-300">By continuing to visit this site you agree to our use of cookies.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={acceptCookies}
                    className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg font-medium hover:from-emerald-600 hover:to-teal-600 transition-all"
                  >
                    Accept All
                  </button>
                  <button
                    onClick={() => setActiveSection('cookies')}
                    className="px-6 py-2 bg-gray-700 text-white rounded-lg font-medium hover:bg-gray-600 transition-colors"
                  >
                    Manage Preferences
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 text-white"
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white rounded-full"></div>
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-white rounded-full"></div>
        </div>

        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block mb-6"
            >
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl">
                  <Shield className="w-12 h-12 text-blue-300" />
                </div>
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl">
                  <Lock className="w-12 h-12 text-blue-300" />
                </div>
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl">
                  <Eye className="w-12 h-12 text-blue-300" />
                </div>
              </div>
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Policy</span>
            </h1>
            
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Protecting your personal information is our priority. Learn how we collect, use, and safeguard your data.
            </p>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl hover:bg-white/20 transition-colors cursor-pointer"
              onClick={() => {
                const overview = document.getElementById('overview');
                overview?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <Sparkles className="w-5 h-5" />
              <span>Explore Our Privacy Principles</span>
              <ChevronRight className="w-5 h-5" />
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Privacy Principles */}
        <motion.section
          {...fadeInUp}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Privacy Principles</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We're committed to protecting your privacy through these core principles</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {privacyPrinciples.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-100"
              >
                <div className={`${principle.color} p-3 rounded-xl w-fit mb-4`}>
                  {principle.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{principle.title}</h3>
                <p className="text-gray-600">{principle.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Privacy Sections */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {privacySections.map((section, index) => (
              <motion.div
                key={section.id}
                id={section.id}
                variants={itemVariants}
                className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 hover:border-blue-200 transition-all"
              >
                <button
                  onClick={() => setActiveSection(activeSection === section.id ? null : section.id)}
                  className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`bg-gradient-to-r ${section.color} p-3 rounded-xl group-hover:scale-110 transition-transform`}>
                      {React.cloneElement(section.icon, { className: "w-6 h-6 text-white" })}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-blue-600 font-medium mt-1">
                        <BookOpen className="w-4 h-4" />
                        Section {index + 1} of {privacySections.length}
                      </div>
                    </div>
                  </div>
                  {activeSection === section.id ? (
                    <ChevronUp className="w-6 h-6 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-gray-500" />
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
                          <div className="prose prose-lg max-w-none">
                            {section.content.split('\n').map((paragraph, idx) => (
                              <p key={idx} className="text-gray-700 mb-4 last:mb-0">
                                {paragraph}
                              </p>
                            ))}
                          </div>
                          
                          {section.id === 'overview' && (
                            <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-start gap-3">
                                <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                                <p className="text-blue-700">
                                  <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-IN', { 
                                    day: 'numeric', 
                                    month: 'long', 
                                    year: 'numeric' 
                                  })}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Section */}
          <motion.section
            {...scaleIn}
            className="mt-16"
          >
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-2xl p-8 shadow-2xl">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-3 flex items-center justify-center gap-3">
                  <MessageSquare className="w-8 h-8" />
                  Contacting Us
                </h2>
                <p className="text-gray-300">
                  If you have any questions about this Privacy Policy, the practices of this site, or your dealings with this site, please contact us
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {contactMethods.map((method, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:border-white/40 transition-colors"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`bg-gradient-to-r ${method.color} p-3 rounded-xl`}>
                        {method.icon}
                      </div>
                      <h4 className="text-xl font-bold">{method.title}</h4>
                    </div>
                    <p className="text-gray-300 mb-4">{method.details}</p>
                    <a
                      href={method.action}
                      className="inline-flex items-center gap-2 text-blue-300 hover:text-blue-200 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Contact via {method.title}
                    </a>
                  </motion.div>
                ))}
              </div>
              
              <div className="text-center text-gray-300 text-sm">
                <p>We typically respond to privacy inquiries within 48 hours during business days.</p>
              </div>
            </div>
          </motion.section>

          {/* Data Rights Request Form */}
          <motion.section
            {...fadeInUp}
            className="mt-16"
          >
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-8 border-2 border-emerald-200 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-3 rounded-xl">
                  <Key className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">Exercise Your Data Rights</h3>
                  <p className="text-gray-600">Request access, correction, or deletion of your personal data</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <Download className="w-5 h-5 text-emerald-600" />
                    Data Access Request
                  </h4>
                  <p className="text-gray-600 mb-4">Request a copy of all personal data we hold about you</p>
                  <button className="w-full py-3 bg-emerald-100 text-emerald-700 rounded-lg font-medium hover:bg-emerald-200 transition-colors">
                    Request Data Export
                  </button>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <Trash2 className="w-5 h-5 text-rose-600" />
                    Data Deletion Request
                  </h4>
                  <p className="text-gray-600 mb-4">Request permanent deletion of your personal data</p>
                  <button className="w-full py-3 bg-rose-100 text-rose-700 rounded-lg font-medium hover:bg-rose-200 transition-colors">
                    Request Data Deletion
                  </button>
                </div>
              </div>
              
              <div className="text-center text-sm text-gray-500">
                <p>All requests will be processed within 30 days as required by applicable data protection laws.</p>
              </div>
            </div>
          </motion.section>

          {/* Policy Updates */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border-2 border-amber-200"
          >
            <div className="flex items-start gap-4">
              <AlertCircle className="w-8 h-8 text-amber-600 flex-shrink-0" />
              <div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">Policy Updates</h4>
                <p className="text-gray-700 mb-3">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
                </p>
                <div className="flex items-center gap-2 text-amber-700">
                  <Calendar className="w-4 h-4" />
                  <span className="font-medium">Next Review: {new Date(new Date().setMonth(new Date().getMonth() + 3)).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1, rotate: 360 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 z-40"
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

export default Privacy;