"portfolio-app/src/components/AboutSection.jsx"
import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Target, Heart, Code2, Brain, Rocket, Briefcase } from 'lucide-react';

const AboutSection = ({ personalInfo, aboutPoints }) => {
  const stats = [
    { icon: Code2, label: "Projects Completed", value: "10+", color: "from-blue-500 to-cyan-500" },
    { icon: Brain, label: "AI Integrations", value: "5+", color: "from-purple-500 to-pink-500" },
    { icon: Rocket, label: "Years Experience", value: "4+", color: "from-orange-500 to-red-500" },
    { icon: Briefcase, label: "Happy Clients", value: "8+", color: "from-green-500 to-emerald-500" }
  ];

  const journeyMilestones = [
    { year: "2020", title: "Started Coding", description: "Began journey with web development fundamentals" },
    { year: "2022", title: "First Freelance Project", description: "Delivered first client project successfully" },
    { year: "2024", title: "B.Tech Graduate", description: "Completed Bachelor of Technology degree" },
    { year: "2025", title: "AI Integration Focus", description: "Started specializing in AI-powered applications" },
    { year: "2025+", title: "Future Vision", description: "Building next-gen AI solutions for businesses" }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-4">
            <span className="text-white text-sm font-bold">✨ WHO AM I</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            B.Tech Graduate | Full Stack Developer | AI Integration Specialist
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Bio & Stats */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
            >
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-4">
                {personalInfo.longSummary} {personalInfo.objective}
              </p>
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                As a {personalInfo.education} graduate, I combine strong academic foundations with 
                practical industry experience. My passion lies in leveraging AI to create intelligent 
                applications that solve real business problems.
              </p>
            </motion.div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.1 }}
                    className={`bg-gradient-to-r ${stat.color} rounded-xl p-4 text-white text-center`}
                  >
                    <Icon className="w-6 h-6 mx-auto mb-2" />
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-xs opacity-90 mt-1">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md flex items-start gap-3">
                <GraduationCap className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Education</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{personalInfo.education}</p>
                  <p className="text-gray-500 dark:text-gray-500 text-xs mt-1">Specialized in Software Development</p>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md flex items-start gap-3">
                <MapPin className="w-6 h-6 text-purple-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Location</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{personalInfo.location}</p>
                  <p className="text-gray-500 dark:text-gray-500 text-xs mt-1">Available for Remote Work</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Goals & Journey */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white"
            >
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-6 h-6" />
                <h3 className="text-xl font-bold">Career Goal</h3>
              </div>
              <p className="text-blue-100 leading-relaxed">
                To become a leading AI-Powered Software Engineer and Integration Architect, building intelligent systems 
                that transform businesses through innovative AI solutions. Aiming to bridge the gap between cutting-edge 
                AI technology and practical business applications.
              </p>
              <div className="mt-4 pt-4 border-t border-blue-400/30">
                <div className="flex items-center gap-2 text-sm">
                  <Rocket className="w-4 h-4" />
                  <span>Target Role: AI Integration Architect | LLM Application Developer</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
            >
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-6 h-6 text-red-500" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">What Drives Me</h3>
              </div>
              <div className="space-y-4">
                {aboutPoints && aboutPoints.map((point, index) => (
                  <div key={index} className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">{point.title}</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{point.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Journey Timeline */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">📈 My Journey</h3>
              <div className="space-y-3">
                {journeyMilestones.map((milestone, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-16">
                      <span className="text-sm font-bold text-blue-500">{milestone.year}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800 dark:text-gray-200">{milestone.title}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Vision Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex flex-col items-center gap-3 px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-xl">
            <span className="text-white text-sm font-medium flex items-center gap-2">
              <span className="text-xl">🎯</span>
              "Building the bridge between traditional software engineering and next-generation AI integration"
            </span>
            <span className="text-white/80 text-xs">
              Open to: Full Stack Development | AI Integration Projects | Technical Consultations
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;