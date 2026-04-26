// portfolio-app/src/AppRouter.jsx
import React, { useState, useEffect } from 'react';
import { HashRouter  as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import PortfolioAssistant from './components/PortfolioAssistant';

// Import all section components
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ServicesSection from './components/ServicesSection';
import BusinessStrategy from './components/BusinessStrategy';
import ContactSection from './components/ContactSection';

// Layout wrapper to handle section visibility
const PageLayout = ({ children, darkMode, toggleDarkMode, currentPath }) => {
  const navigationLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Skills', href: '/skills' },
    { name: 'Projects', href: '/projects' },
    { name: 'Experience', href: '/experience' },
    { name: 'Services', href: '/services' },
    { name: 'Business Strategy', href: '/business-strategy' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <Header 
        navigationLinks={navigationLinks}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />
      <main className="pt-20">
        {children}
      </main>
      <Footer navigationLinks={navigationLinks} />
      <PortfolioAssistant />
    </div>
  );
};

// Individual page components
const HomePage = ({ personalInfo, aboutPoints }) => (
  <>
    <HeroSection personalInfo={personalInfo} />
    <AboutSection personalInfo={personalInfo} aboutPoints={aboutPoints} />
    <SkillsSection />
    <ProjectsSection />
    <ExperienceSection />
    <ServicesSection />
    <BusinessStrategy />
    <ContactSection />
  </>
);

const AboutPage = ({ personalInfo, aboutPoints }) => (
  <>
    <AboutSection personalInfo={personalInfo} aboutPoints={aboutPoints} />
  </>
);

const SkillsPage = () => (
  <>
    <SkillsSection />
  </>
);

const ProjectsPage = () => (
  <>
    <ProjectsSection />
  </>
);

const ExperiencePage = () => (
  <>
    <ExperienceSection />
  </>
);

const ServicesPage = () => (
  <>
    <ServicesSection />
  </>
);

const BusinessStrategyPage = () => (
  <>
    <BusinessStrategy />
  </>
);

const ContactPage = () => (
  <>
    <ContactSection />
  </>
);

function AppRouter() {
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

  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode} currentPath="/">
            <HomePage personalInfo={personalInfo} aboutPoints={aboutPoints} />
          </PageLayout>
        } />
        <Route path="/about" element={
          <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode} currentPath="/about">
            <AboutPage personalInfo={personalInfo} aboutPoints={aboutPoints} />
          </PageLayout>
        } />
        <Route path="/skills" element={
          <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode} currentPath="/skills">
            <SkillsPage />
          </PageLayout>
        } />
        <Route path="/projects" element={
          <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode} currentPath="/projects">
            <ProjectsPage />
          </PageLayout>
        } />
        <Route path="/experience" element={
          <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode} currentPath="/experience">
            <ExperiencePage />
          </PageLayout>
        } />
        <Route path="/services" element={
          <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode} currentPath="/services">
            <ServicesPage />
          </PageLayout>
        } />
        <Route path="/business-strategy" element={
          <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode} currentPath="/business-strategy">
            <BusinessStrategyPage />
          </PageLayout>
        } />
        <Route path="/contact" element={
          <PageLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode} currentPath="/contact">
            <ContactPage />
          </PageLayout>
        } />
      </Routes>
    </Router>
  );
}

export default AppRouter;