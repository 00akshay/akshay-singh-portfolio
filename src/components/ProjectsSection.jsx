import React, { useState } from 'react';
import ProjectCard from './ProjectCard';

const projects = [
  {
    id: 1,
    title: "Text-to-Speech Tool (Indian Native Languages)",
    description: "A comprehensive Text-to-Speech application supporting multiple Indian regional languages with language processing and speech synthesis integration.",
    features: [
      "Multiple Indian Language Support", 
      "Speech Synthesis Integration", 
      "Language Processing", 
      "API Optimization",
      "Accessibility Focus",
      "Regional Language Support"
    ],
    techStack: ["JavaScript", "Web Speech API", "REST API", "Node.js", "Python"],
    status: "Completed",
    github: "https://github.com/akshaysingh/tts-indian-languages",
    live: "#",
    image: null,
    category: "AI & Accessibility"
  },
  {
    id: 2,
    title: "ASP.NET Core RESTful APIs (50+ APIs)",
    description: "Designed and developed 50+ production-ready RESTful APIs using ASP.NET Core with clean architecture and enterprise-grade features.",
    features: [
      "JWT Authentication & Authorization",
      "Role-Based Access Control",
      "CRUD Operations",
      "API Validation & Exception Handling",
      "Clean Architecture",
      "Database Query Optimization"
    ],
    techStack: ["ASP.NET Core", "C#", "SQL Server", "JWT", "Swagger", "Entity Framework"],
    status: "Completed",
    github: "https://github.com/akshaysingh/dotnet-core-apis",
    live: "#",
    image: null,
    category: "Backend Development"
  },
  {
    id: 3,
    title: "Election Management System",
    description: "Windows-based election management application with secure vote recording, voter data handling, and result tabulation logic.",
    features: [
      "Voter Data Management",
      "Secure Vote Recording",
      "Result Tabulation",
      "Intuitive Admin UI",
      "Data Integrity Controls",
      "Validation Systems"
    ],
    techStack: ["JavaScript", "Windows Application", "Local Storage", "HTML/CSS", "Electron"],
    status: "Completed",
    github: "https://github.com/akshaysingh/election-management",
    live: "#",
    image: null,
    category: "Desktop Application"
  },
  {
    id: 4,
    title: "Derived Test Theory System",
    description: "Live implementation of Deriving Test Theory concepts for structured evaluation systems with scoring logic and analytical reporting.",
    features: [
      "Scoring Logic Design",
      "Test Validation",
      "Analytical Reporting",
      "Dynamic Test Generation",
      "Statistical Calculations",
      "Performance Metrics"
    ],
    techStack: ["React.js", ".NET Core", "SQL Server", "Chart.js", "REST API"],
    status: "Completed",
    github: "https://github.com/akshaysingh/test-theory-system",
    live: "#",
    image: null,
    category: "Educational Technology"
  },
  {
    id: 5,
    title: "GSTFlow - Invoice Management",
    description: "Complete GST invoice management system for businesses with invoice generation, PDF download, tax calculation, and client management.",
    features: [
      "Invoice Generator",
      "PDF Download",
      "GST Tax Calculation",
      "Client Management",
      "Business Analytics",
      "Payment Tracking"
    ],
    techStack: ["React.js", ".NET Core", "SQL Server", "REST API", "PDF Generator"],
    status: "Completed",
    github: "https://github.com/akshaysingh/gstflow",
    live: "#",
    image: null,
    category: "Business Application"
  },
  {
    id: 6,
    title: "AI JSON Converter System",
    description: "AI-based JSON content converter with intelligent category system and dynamic processing for structured data generation.",
    features: [
      "AI-Powered Conversion",
      "Smart Category System",
      "Dynamic Processing",
      "Real-time Validation",
      "Batch Processing",
      "Schema Detection"
    ],
    techStack: ["React.js", "OpenAI API", "Node.js", "MongoDB", "Express.js"],
    status: "In Progress",
    github: "https://github.com/akshaysingh/ai-json-converter",
    live: "#",
    image: null,
    category: "AI Integration"
  },
  {
    id: 7,
    title: "Production Issue Resolution Dashboard",
    description: "Enterprise dashboard for monitoring production issues, tracking resolutions, and analyzing system performance metrics.",
    features: [
      "Real-time Issue Tracking",
      "Performance Analytics",
      "Automated Alerts",
      "Root Cause Analysis",
      "Resolution Time Tracking",
      "Team Collaboration Tools"
    ],
    techStack: ["React.js", ".NET Core", "SignalR", "SQL Server", "Redis"],
    status: "In Progress",
    github: "https://github.com/akshaysingh/issue-dashboard",
    live: "#",
    image: null,
    category: "DevOps & Monitoring"
  },
  {
    id: 8,
    title: "Database Optimization Toolkit",
    description: "Tools and scripts for database performance optimization, query analysis, and performance tuning for SQL Server databases.",
    features: [
      "Query Performance Analysis",
      "Index Recommendations",
      "Execution Plan Visualization",
      "Slow Query Detection",
      "Performance Baseline",
      "Optimization Reports"
    ],
    techStack: ["SQL Server", "Python", "PowerShell", ".NET Core", "Azure Data Studio"],
    status: "Planned",
    github: "https://github.com/akshaysingh/db-optimizer",
    live: "#",
    image: null,
    category: "Database Tools"
  }
];

// Category filters
const categories = ["all", "AI Integration", "Backend Development", "Business Application", "Desktop Application", "Educational Technology", "DevOps & Monitoring", "Database Tools"];

const ProjectsSection = () => {
  const [filter, setFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProjects = projects.filter(project => {
    const matchesStatus = filter === "all" || project.status.toLowerCase() === filter;
    const matchesCategory = categoryFilter === "all" || project.category === categoryFilter;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.techStack.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesStatus && matchesCategory && matchesSearch;
  });

  // Statistics
  const stats = {
    total: projects.length,
    completed: projects.filter(p => p.status === "Completed").length,
    inProgress: projects.filter(p => p.status === "In Progress").length,
    planned: projects.filter(p => p.status === "Planned").length
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-4">
            <span className="text-white text-sm font-bold">🚀 LIVE PROJECTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            50+ APIs Developed | 8+ Production Projects | Enterprise Solutions
          </p>
        </div>

        {/* Project Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-md">
            <div className="text-2xl font-bold text-blue-500">{stats.total}</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">Total Projects</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-md">
            <div className="text-2xl font-bold text-green-500">{stats.completed}</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">Completed</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-md">
            <div className="text-2xl font-bold text-yellow-500">{stats.inProgress}</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">In Progress</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-md">
            <div className="text-2xl font-bold text-purple-500">{stats.planned}</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">Planned</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 mb-8">
          {/* Status Filter */}
          <div className="flex flex-wrap gap-3 justify-center">
            {["all", "completed", "in progress", "planned"].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  filter === status
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
                }`}
              >
                {status === "all" ? "All Projects" : status === "completed" ? "✅ Completed" : status === "in progress" ? "🔄 In Progress" : "📋 Planned"}
              </button>
            ))}
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setCategoryFilter(category)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                  categoryFilter === category
                    ? "bg-purple-500 text-white"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-600"
                }`}
              >
                {category === "all" ? "All Categories" : category}
              </button>
            ))}
          </div>
          
          {/* Search */}
          <input
            type="text"
            placeholder="🔍 Search projects by title, description, or technology..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">No projects found matching your criteria.</p>
          </div>
        )}

        {/* Highlight Section */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white text-center">
          <h3 className="text-xl font-bold mb-2">🏆 Key Achievement</h3>
          <p className="text-blue-100">
            Designed and developed <strong>50+ RESTful APIs</strong> using ASP.NET Core with JWT authentication, 
            role-based access control, and optimized database queries serving thousands of requests.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;