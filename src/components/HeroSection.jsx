// portfolio-app/src/components/HeroSection.jsx
import React, { useState } from 'react';
import { Mail, Github, Linkedin, ArrowRight, Phone, MapPin, Shield, Send, Briefcase, Sparkles } from 'lucide-react';

const HeroSection = ({ personalInfo }) => {
  const [showResumeModal, setShowResumeModal] = useState(false);
  
  // Get data from environment variables
  const githubUrl = import.meta.env.VITE_GITHUB_URL;
  const linkedinUrl = import.meta.env.VITE_LINKEDIN_URL;
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL;
  const contactPhone = import.meta.env.VITE_CONTACT_PHONE;
  const name = import.meta.env.VITE_NAME;

  // Security: No direct download - redirect to contact form
  const handleResumeRequest = () => {
    setShowResumeModal(true);
  };

  const handleContactRedirect = () => {
    setShowResumeModal(false);
    scrollToContact();
  };

  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToProjects = () => {
    const projectsSection = document.querySelector('#projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Stats for social proof
  const stats = [
    { value: "50+", label: "APIs Developed", icon: <Briefcase className="w-4 h-4" /> },
    { value: "45%", label: "Performance Gain", icon: <Sparkles className="w-4 h-4" /> },
    { value: "24/7", label: "Support Available", icon: <Shield className="w-4 h-4" /> }
  ];

  return (
    <>
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background animated gradient */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 dark:bg-purple-900/20 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-300 dark:bg-blue-900/20 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          {/* Badge */}
          <div className="inline-block mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold animate-pulse shadow-lg">
            🚀 Senior Software Engineer | Open for Opportunities
          </div>
          
          {/* Name with gradient */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient">
              {name || "Akshay Singh"}
            </span>
          </h1>
          
          {/* Role badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <span className="px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium">
              Software Engineer
            </span>
            <span className="px-4 py-2 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium">
              Full Stack Developer
            </span>
            <span className="px-4 py-2 bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400 rounded-full text-sm font-medium">
              AI Integration Expert
            </span>
          </div>
          
          {/* Location & Contact */}
          <div className="flex flex-wrap justify-center gap-4 mb-6 text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-1 text-sm bg-white/50 dark:bg-gray-800/50 px-3 py-1.5 rounded-full backdrop-blur-sm">
              <MapPin className="w-4 h-4 text-blue-500" />
              <span>Delhi NCR, India</span>
            </div>
            <div className="flex items-center gap-1 text-sm bg-white/50 dark:bg-gray-800/50 px-3 py-1.5 rounded-full backdrop-blur-sm">
              <Phone className="w-4 h-4 text-green-500" />
              <span>{contactPhone || "+91 XXXXXXXXXX"}</span>
            </div>
            <div className="flex items-center gap-1 text-sm bg-white/50 dark:bg-gray-800/50 px-3 py-1.5 rounded-full backdrop-blur-sm">
              <Mail className="w-4 h-4 text-purple-500" />
              <span>{contactEmail || "contact@example.com"}</span>
            </div>
          </div>
          
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center group">
                <div className="flex items-center justify-center gap-1 text-2xl font-bold text-gray-800 dark:text-white">
                  {stat.icon}
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
          
          {/* Description */}
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
            Dynamic Senior Software Engineer with proven track record at Orchestrate Consultancy Services, 
            excelling in <span className="font-semibold text-blue-600 dark:text-blue-400">database optimization (45% improvement)</span>, 
            production issue resolution, and full-stack development with <span className="font-semibold text-purple-600 dark:text-purple-400">50+ RESTful APIs</span> delivered.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button
              onClick={scrollToProjects}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              View Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            {/* SECURITY: No download - Request Resume button instead */}
            <button
              onClick={handleResumeRequest}
              className="px-8 py-3 border-2 border-blue-500 text-blue-600 dark:text-blue-400 rounded-lg font-semibold hover:bg-blue-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <Shield className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Request Resume
            </button>
            
            <button
              onClick={scrollToContact}
              className="px-8 py-3 bg-gray-800 dark:bg-gray-700 text-white rounded-lg font-semibold hover:bg-gray-900 dark:hover:bg-gray-600 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
            >
              <Send className="w-5 h-5" />
              Contact Me
            </button>
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center gap-6">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all transform hover:scale-110"
              aria-label="GitHub Profile"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all transform hover:scale-110"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href={`mailto:${contactEmail}`}
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all transform hover:scale-110"
              aria-label="Email Me"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>

          {/* Trust Badge */}
          <div className="mt-8 flex justify-center">
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-500 bg-white/50 dark:bg-gray-800/30 px-3 py-1.5 rounded-full backdrop-blur-sm">
              <Shield className="w-3 h-3 text-green-500" />
              <span>Verified Professional</span>
              <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
              <span>5+ Years Experience</span>
              <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
              <span>Available for Hire</span>
            </div>
          </div>
        </div>
      </section>

      {/* Resume Request Modal - Security: No download, just contact form */}
      {showResumeModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn" onClick={() => setShowResumeModal(false)}>
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6 shadow-2xl transform animate-scaleIn" onClick={(e) => e.stopPropagation()}>
            <div className="text-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Secure Resume Access</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                For security and privacy reasons, resumes are shared only upon direct request.
              </p>
            </div>
            
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-6">
              <p className="text-sm text-blue-800 dark:text-blue-300 flex items-start gap-2">
                <Shield className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Your resume contains personal contact information. To protect your privacy, it's shared only with verified recruiters and potential employers.</span>
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleContactRedirect}
                className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Contact to Receive Resume
              </button>
              
              <button
                onClick={() => setShowResumeModal(false)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
              >
                Cancel
              </button>
            </div>

            <p className="text-xs text-gray-500 dark:text-gray-500 text-center mt-4">
              Alternative: Connect on LinkedIn for professional verification
            </p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { 
            opacity: 0;
            transform: scale(0.95);
          }
          to { 
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.2s ease-out;
        }
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </>
  );
};

export default HeroSection;