// portfolio-app/src/App.jsx
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ServicesSection from './components/ServicesSection';
import BusinessStrategy from './components/BusinessStrategy'; // Add this import
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import PortfolioAssistant from './components/PortfolioAssistant';


// Define the data here
const navigationLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Services', href: '#services' },
  { name: 'Business Strategy', href: '#business-strategy' }, // Add this line
  { name: 'Contact', href: '#contact' }
];

const personalInfo = {
  name: "Akshay Singh",
  role: "Full Stack Developer | AI Integration Developer",
  location: "India",
  education: "B.TECH (Bachelor of Technology)",
  longSummary: "Full Stack Developer with experience in building real-world applications using React, .NET, SQL Server, and AI integration. ",
  objective: "Focused on building scalable business applications, automation tools, and AI-powered systems.",
  shortBio: "I build intelligent, scalable web applications using modern technologies and AI integration."
};

const aboutPoints = [
  {
    title: "B.TECH Graduate",
    description: "Bachelor of Technology with focus on software development, database management, and web technologies."
  },
  {
    title: "Full Stack Journey",
    description: "From frontend UI to backend APIs and database design, I build complete web applications end-to-end."
  },
  {
    title: "AI Enthusiast",
    description: "Passionate about integrating AI capabilities into web apps to automate tasks and provide intelligent features."
  }
];

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved !== null ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
        <Header 
          navigationLinks={navigationLinks}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />
        <main>
          <HeroSection personalInfo={personalInfo} />
          <AboutSection personalInfo={personalInfo} aboutPoints={aboutPoints} />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <ServicesSection />
          <BusinessStrategy /> 
          <ContactSection />
        </main>
        <Footer navigationLinks={navigationLinks} />
        <PortfolioAssistant />
      </div>
    </div>
  );
}

export default App;