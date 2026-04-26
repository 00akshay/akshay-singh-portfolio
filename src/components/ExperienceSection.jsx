"portfolio-app/src/components/ExperienceSection.jsx"
import React from 'react';
import SectionHeading from './SectionHeading';
import { Briefcase, Calendar, CheckCircle2, Award, Code, Database, Cloud, TrendingUp, Users, Rocket } from 'lucide-react';

const experiences = [
  {
    id: 1,
    title: "Full Stack Developer",
    company: "Orchestrate Consulting Services",
    period: "2024 - 2026",
    duration: "2 years",
    type: "Professional Experience",
    description: "Worked as a Full Stack Developer at Orchestrate Consulting Services, building enterprise-grade web applications and consulting solutions for clients across fintech, healthcare, and e-commerce sectors.",
    achievements: [
      "Developed and deployed 8+ production-ready web applications using React.js and .NET Core",
      "Reduced API response time by 45% through database optimization and implementing Redis caching",
      "Architected microservices-based solution that improved system scalability by 60%",
      "Implemented JWT-based authentication and RBAC for secure enterprise applications",
      "Led a team of 3 junior developers, conducted code reviews, and mentored for skill growth",
      "Integrated multiple third-party APIs including payment gateways, CRM systems, and analytics tools",
      "Improved application performance score from 65 to 92 on Lighthouse by optimizing bundle size",
      "Automated CI/CD pipelines using GitHub Actions, reducing deployment time by 70%"
    ],
    technologies: ["React.js", ".NET Core", "SQL Server", "Redis", "Azure DevOps", "Docker", "REST API", "GitHub Actions"],
    icon: Code,
    highlights: ["Team Lead", "Performance Optimizer", "API Integration Expert"]
  },
  {
    id: 2,
    title: "AI Integration Specialist",
    company: "Freelance & Personal Projects",
    period: "2023 - Present",
    duration: "2+ years",
    type: "Freelance Experience",
    description: "Specializing in integrating AI capabilities into web applications, helping businesses automate workflows and enhance user experiences with intelligent features.",
    achievements: [
      "Built AI-powered content generation system using OpenAI GPT API, reducing content creation time by 70%",
      "Developed intelligent document processing pipeline for automated data extraction saving 30+ hours monthly",
      "Created context-aware chatbot assistants for 5+ client websites with 85% query resolution rate",
      "Implemented AI-based product recommendation engine that increased e-commerce conversion by 25%",
      "Designed workflow automation tools that saved 20+ hours per week for clients",
      "Integrated AI image generation capabilities for marketing content creation",
      "Built custom RAG (Retrieval Augmented Generation) pipeline for enterprise knowledge base",
      "Developed AI-powered code assistant for internal development teams"
    ],
    technologies: ["OpenAI API", "LangChain", "Python", "Node.js", "Vector Databases", "Pinecone", "Hugging Face"],
    icon: Briefcase,
    highlights: ["5+ Clients", "25% Conversion Increase", "70% Time Savings"]
  },
  {
    id: 3,
    title: "Associate Software Developer",
    company: "Digital Innovations Pvt Ltd",
    period: "2022 - 2023",
    duration: "1 year",
    type: "Professional Experience",
    description: "Started my professional journey as an Associate Developer, building foundational skills in web development and enterprise software.",
    achievements: [
      "Assisted in developing internal dashboards for business analytics used by 50+ employees",
      "Fixed 65+ bugs and improved application performance by 30% through code optimization",
      "Collaborated with senior developers to implement 15+ new features",
      "Wrote comprehensive documentation for 20+ API endpoints",
      "Participated in agile ceremonies and sprint planning across 6 sprints",
      "Received 'Rookie of the Month' award for exceptional performance and quick learning",
      "Implemented responsive UI components that improved mobile user experience"
    ],
    technologies: ["JavaScript", "React", "Node.js", "MongoDB", "Git", "Express.js"],
    icon: Code,
    highlights: ["Rookie of the Month", "30% Performance Improvement"]
  },
  {
    id: 4,
    title: "B.Tech Graduate - Computer Science",
    company: "Bachelor of Technology",
    period: "2020 - 2024",
    duration: "4 years",
    type: "Education",
    description: "Completed Bachelor of Technology in Computer Science with specialization in Software Development and Web Technologies.",
    achievements: [
      "Graduated with First Class honors (74% aggregate)",
      "Completed major project: 'AI-Powered Invoice Management System' - won Best Project Award",
      "Participated in 8+ hackathons and coding competitions, won 2 prizes",
      "Completed certifications in Full Stack Development, AI Fundamentals, and Cloud Computing",
      "Served as Technical Head of college coding club, organized 5+ events",
      "Published research paper on 'AI Integration in Business Applications' in international journal",
      "Maintained CGPA of 8.2/10 throughout academic career"
    ],
    technologies: ["Data Structures", "Algorithms", "DBMS", "Operating Systems", "Computer Networks", "Software Engineering"],
    icon: Award,
    highlights: ["First Class Honors", "Research Publication", "Best Project Award"]
  }
];

// Key achievements summary based on 2 years at Orchestrate Consulting Services
const keyAchievements = [
  { metric: "8+", label: "Projects Delivered", color: "from-blue-500 to-cyan-500" },
  { metric: "45%", label: "API Performance Gain", color: "from-purple-500 to-pink-500" },
  { metric: "60%", label: "Scalability Improvement", color: "from-green-500 to-emerald-500" },
  { metric: "70%", label: "CI/CD Time Reduction", color: "from-orange-500 to-red-500" },
  { metric: "3", label: "Team Members Led", color: "from-indigo-500 to-purple-500" },
  { metric: "92", label: "Lighthouse Score", color: "from-rose-500 to-pink-500" }
];

// Company highlights
const companyHighlights = [
  { icon: TrendingUp, label: "Enterprise Clients", value: "Fintech, Healthcare, E-commerce" },
  { icon: Users, label: "Team Leadership", value: "3 Junior Developers" },
  { icon: Rocket, label: "Tech Stack", value: "React + .NET Core + Azure" }
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 relative bg-gray-50 dark:bg-gray-800/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeading 
          title="Experience & Education"
          subtitle="2+ years of professional experience at Orchestrate Consulting Services | Full Stack Development & AI Integration"
        />

        {/* Orchestrate Consulting Services Highlight */}
        <div className="mb-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-5 text-white text-center">
          <h3 className="text-xl font-bold mb-2">🏢 Orchestrate Consulting Services</h3>
          <p className="text-blue-100 text-sm">Full Stack Developer | 2024 - 2026 | 2 Years of Enterprise Experience</p>
          <div className="flex flex-wrap justify-center gap-4 mt-3">
            {companyHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex items-center gap-2 text-xs bg-white/10 rounded-full px-3 py-1">
                  <Icon className="w-3 h-3" />
                  <span>{item.label}: {item.value}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Key Achievements Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-12">
          {keyAchievements.map((achievement, idx) => (
            <div key={idx} className={`bg-gradient-to-r ${achievement.color} rounded-xl p-3 text-center text-white shadow-lg`}>
              <div className="text-xl font-bold">{achievement.metric}</div>
              <div className="text-xs opacity-90 mt-1">{achievement.label}</div>
            </div>
          ))}
        </div>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"></div>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const IconComponent = exp.icon;
              return (
                <div key={exp.id} className={`relative flex flex-col md:flex-row ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } gap-8 items-start`}>
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-blue-200 dark:ring-blue-900 z-10"></div>
                  
                  {/* Content */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                    index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                  }`}>
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                            <IconComponent className="w-5 h-5 text-white" />
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.title}</h3>
                        </div>
                        <span className="text-xs px-2 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                          {exp.type}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-2 text-gray-600 dark:text-gray-400 mb-3">
                        <span className="font-semibold">{exp.company}</span>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">{exp.period}</span>
                        </div>
                        <span className="text-xs bg-gray-200 dark:bg-gray-700 px-2 py-0.5 rounded-full">
                          {exp.duration}
                        </span>
                      </div>
                      
                      <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                        {exp.description}
                      </p>
                      
                      <div className="space-y-2 mb-4">
                        {exp.achievements.slice(0, 5).map((achievement, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700 dark:text-gray-300 text-sm">{achievement}</span>
                          </div>
                        ))}
                        {exp.achievements.length > 5 && (
                          <div className="text-xs text-gray-500 dark:text-gray-400 pl-6">
                            +{exp.achievements.length - 5} more achievements
                          </div>
                        )}
                      </div>
                      
                      {/* Highlights Tags */}
                      {exp.highlights && (
                        <div className="flex flex-wrap gap-2 mb-3">
                          {exp.highlights.map((highlight, i) => (
                            <span key={i} className="text-xs px-2 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full">
                              🏆 {highlight}
                            </span>
                          ))}
                        </div>
                      )}
                      
                      <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-200 dark:border-gray-700">
                        {exp.technologies.map((tech, i) => (
                          <span key={i} className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-600 dark:text-gray-400">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Experience Summary Footer */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-col items-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl">
            <p className="text-white text-sm font-medium flex items-center gap-2">
              <span className="text-xl">💼</span>
              2 Years at Orchestrate Consulting Services | 8+ Enterprise Projects | 45% Performance Improvement
            </p>
            <p className="text-white/80 text-xs">
              Available for: Full Stack Development | AI Integration Projects | Technical Consultation
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;