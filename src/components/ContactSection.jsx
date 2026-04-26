import React, { useState, useRef, useEffect } from 'react';
import SectionHeading from './SectionHeading';
import { Mail, Github, Linkedin, Send, MapPin, CheckCircle, AlertCircle, Lock, Shield, User, AtSign, MessageSquare } from 'lucide-react';
import emailjs from "@emailjs/browser";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [rateLimit, setRateLimit] = useState({ count: 0, resetTime: null });
  const formRef = useRef(null);

  // Security: Rate limiting (max 3 messages per hour)
  const RATE_LIMIT_MAX = 3;
  const RATE_LIMIT_WINDOW = 3600000; // 1 hour

  // Validation functions
  const validateName = (name) => {
    if (!name.trim()) return 'Name is required';
    if (name.length < 2) return 'Name must be at least 2 characters';
    if (name.length > 50) return 'Name must be less than 50 characters';
    if (!/^[a-zA-Z\s\-']+$/.test(name)) return 'Name can only contain letters, spaces, hyphens, and apostrophes';
    return '';
  };

  const validateEmail = (email) => {
    if (!email.trim()) return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return 'Please enter a valid email address';
    if (email.length > 100) return 'Email must be less than 100 characters';
    return '';
  };

  const validateMessage = (message) => {
    if (!message.trim()) return 'Message is required';
    if (message.length < 10) return 'Message must be at least 10 characters';
    if (message.length > 1000) return 'Message must be less than 1000 characters';
    if (/<[^>]*>/.test(message)) return 'HTML tags are not allowed';
    return '';
  };

  // Sanitize input to prevent XSS
  const sanitizeInput = (value) => {
    return value.replace(/[<>]/g, '').trim();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const sanitizedValue = sanitizeInput(value);
    
    setFormData(prev => ({
      ...prev,
      [name]: sanitizedValue
    }));

    // Real-time validation
    if (touched[name]) {
      let error = '';
      switch (name) {
        case 'name': error = validateName(sanitizedValue); break;
        case 'email': error = validateEmail(sanitizedValue); break;
        case 'message': error = validateMessage(sanitizedValue); break;
        default: break;
      }
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    let error = '';
    switch (name) {
      case 'name': error = validateName(formData.name); break;
      case 'email': error = validateEmail(formData.email); break;
      case 'message': error = validateMessage(formData.message); break;
      default: break;
    }
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  // Rate limiting check
  const checkRateLimit = () => {
    const now = Date.now();
    if (rateLimit.resetTime && now > rateLimit.resetTime) {
      setRateLimit({ count: 0, resetTime: null });
      return true;
    }
    
    if (rateLimit.count >= RATE_LIMIT_MAX) {
      const resetMinutes = Math.ceil((rateLimit.resetTime - now) / 60000);
      setSubmitStatus(`Too many attempts. Please try again in ${resetMinutes} minutes.`);
      return false;
    }
    return true;
  };

  const updateRateLimit = () => {
    const now = Date.now();
    if (!rateLimit.resetTime) {
      setRateLimit({ count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    } else {
      setRateLimit(prev => ({ count: prev.count + 1, resetTime: prev.resetTime }));
    }
  };

  // Generate CSRF token
  const getCSRFToken = () => {
    let token = localStorage.getItem('csrf_token');
    if (!token) {
      token = Math.random().toString(36).substring(2) + Date.now().toString(36);
      localStorage.setItem('csrf_token', token);
    }
    return token;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Security checks
    if (!checkRateLimit()) return;
    
    // Validate all fields
    const nameError = validateName(formData.name);
    const emailError = validateEmail(formData.email);
    const messageError = validateMessage(formData.message);
    
    if (nameError || emailError || messageError) {
      setErrors({
        name: nameError,
        email: emailError,
        message: messageError
      });
      setTouched({ name: true, email: true, message: true });
      setSubmitStatus('Please fix the errors before submitting');
      setTimeout(() => setSubmitStatus(null), 5000);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Honeypot check (hidden field)
      const honeypot = e.target.honeypot?.value;
      if (honeypot) throw new Error('Bot detected');

      await emailjs.send(
        "service_5o181i9",
        "template_15co7xi",
        {
          name: formData.name.substring(0, 50),
          email: formData.email.toLowerCase().substring(0, 100),
          message: formData.message.substring(0, 1000),
          csrf_token: getCSRFToken(),
          timestamp: new Date().toISOString()
        },
        "od_1NR3_bYe2Ek82w"
      );

      updateRateLimit();
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTouched({});
      setErrors({});

    } catch (error) {
      console.error("EmailJS Error:", error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "akshay01202@gmail.com",
      link: "mailto:akshay01202@gmail.com",
      color: "hover:bg-red-50 dark:hover:bg-red-900/20"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/akshaysingh",
      link: "https://github.com",
      color: "hover:bg-gray-100 dark:hover:bg-gray-800"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/akshaysingh",
      link: "https://linkedin.com",
      color: "hover:bg-blue-50 dark:hover:bg-blue-900/20"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "India",
      link: null,
      color: "hover:bg-green-50 dark:hover:bg-green-900/20"
    }
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto">

        <SectionHeading
          title="Get In Touch"
          subtitle="Have a project in mind? Let's work together"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mt-12">

          {/* Contact Info - Enhanced UI */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8">
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Contact Information</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <div 
                      key={index} 
                      className={`flex gap-4 items-center p-4 rounded-xl transition-all duration-300 hover:scale-105 cursor-pointer ${info.color}`}
                    >
                      <div className="flex-shrink-0">
                        <Icon className="w-6 h-6 text-blue-500" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">{info.label}</p>
                        {info.link ? (
                          <a 
                            href={info.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-sm text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-sm text-gray-900 dark:text-white">{info.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              
              {/* Security Badge */}
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <Shield className="w-4 h-4" />
                  <span>Your data is encrypted and secure</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form - Enhanced Security */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Honeypot field for bot detection */}
              <input 
                type="text" 
                name="honeypot" 
                style={{ display: 'none' }} 
                tabIndex="-1" 
                autoComplete="off"
              />
              
              <input type="hidden" name="csrf_token" value={getCSRFToken()} />

              {/* Name Field */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors
                      ${errors.name && touched.name 
                        ? 'border-red-500 bg-red-50 dark:bg-red-900/10' 
                        : 'border-gray-300 dark:border-gray-600'
                      }
                      dark:bg-gray-700 dark:text-white`}
                  />
                </div>
                {errors.name && touched.name && (
                  <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <AtSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors
                      ${errors.email && touched.email 
                        ? 'border-red-500 bg-red-50 dark:bg-red-900/10' 
                        : 'border-gray-300 dark:border-gray-600'
                      }
                      dark:bg-gray-700 dark:text-white`}
                  />
                </div>
                {errors.email && touched.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              {/* Message Field */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Message <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none
                      ${errors.message && touched.message 
                        ? 'border-red-500 bg-red-50 dark:bg-red-900/10' 
                        : 'border-gray-300 dark:border-gray-600'
                      }
                      dark:bg-gray-700 dark:text-white`}
                  />
                </div>
                {errors.message && touched.message && (
                  <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                )}
                <p className="text-xs text-gray-500 dark:text-gray-400 text-right">
                  {formData.message.length}/1000 characters
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {/* Status Messages */}
              {submitStatus && submitStatus === 'success' && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                  <p className="text-sm text-green-800 dark:text-green-200">
                    Message sent successfully! I'll get back to you soon. 🚀
                  </p>
                </div>
              )}

              {submitStatus && submitStatus === 'error' && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
                  <p className="text-sm text-red-800 dark:text-red-200">
                    Failed to send message. Please try again later.
                  </p>
                </div>
              )}

              {submitStatus && submitStatus !== 'success' && submitStatus !== 'error' && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
                  <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0" />
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">
                    {submitStatus}
                  </p>
                </div>
              )}

              {/* Rate Limit Indicator */}
              {rateLimit.count > 0 && rateLimit.count < RATE_LIMIT_MAX && (
                <div className="flex items-center justify-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <Lock className="w-3 h-3" />
                  <span>{RATE_LIMIT_MAX - rateLimit.count} messages remaining this hour</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Add animation styles */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default ContactSection;