// portfolio-app/src/components/ServicesSection.jsx
import React, { useState } from 'react';
import SectionHeading from './SectionHeading';
import { 
  Code2, 
  Server, 
  Brain, 
  LayoutDashboard, 
  Building2, 
  Bot,
  Database,
  Shield,
  TrendingUp,
  Users,
  X,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  BarChart3,
  Lock,
  Cloud
} from 'lucide-react';

const services = [
  {
    id: 1,
    title: "ERP Solution – Microsoft Dynamics NAV / Business Central",
    shortDescription: "Complete, scalable ERP solution to streamline business operations, improve financial control, and enable data-driven decision-making.",
    icon: Database,
    color: "from-blue-500 to-indigo-600",
    detailedContent: {
      overview: "A complete, scalable ERP solution built on Microsoft Dynamics NAV (Navision), designed to streamline business operations, improve financial control, and enable data-driven decision-making for growing companies.",
      problemStatement: "Many businesses struggle with manual data handling and errors, lack of real-time financial visibility, poor inventory tracking, disconnected systems across departments, and security risks with unauthorized data access. These issues slow down growth and increase operational costs.",
      solution: "This ERP system centralizes all business processes into a single, secure platform. It automates workflows across finance, sales, purchase, and inventory while providing real-time insights and intelligent reporting.",
      technologies: ["Microsoft Dynamics NAV", "Business Central", "AL / C-AL Programming", "SQL Server", "API Integrations", "Cloud Architecture"],
      features: [
        "Financial Management (GL, AR, AP, Cash Flow)",
        "Sales & Purchase Automation",
        "Inventory & Warehouse Tracking",
        "GST & Tax Compliance (India-ready)",
        "Custom Reports & Dashboards",
        "Role-Based Access Control (RBAC)",
        "Multi-user, multi-location support"
      ],
      security: [
        "Advanced user role permissions (restrict sensitive data access)",
        "Secure authentication and authorization mechanisms",
        "Data encryption for financial and customer records",
        "Audit trails for tracking system activities",
        "Backup and recovery systems to prevent data loss"
      ],
      aiCapabilities: [
        "Smart data insights for better business decisions",
        "Predictive analysis for inventory and sales trends",
        "Automated alerts (low stock, overdue payments, etc.)",
        "Integration-ready with modern AI tools and APIs",
        "Future-ready architecture aligned with cloud ERP evolution"
      ],
      businessImpact: [
        "Increased operational efficiency by up to 40%",
        "Reduced manual errors and processing time",
        "Improved financial transparency and reporting",
        "Faster decision-making with real-time data",
        "Scalable system to support business growth"
      ],
      whyChoose: [
        "Tailored ERP customization based on business needs",
        "Strong focus on security and data protection",
        "Scalable and future-ready with AI capabilities",
        "Cost-effective compared to traditional ERP systems",
        "Designed for real-world business challenges, not just theory"
      ],
      idealFor: ["SMEs and growing businesses", "Retail, manufacturing, and service industries", "Companies looking to digitize operations and scale efficiently"],
      process: [
        "Requirements gathering & business analysis",
        "System design & customization planning",
        "Development & configuration",
        "Data migration & integration",
        "Testing & quality assurance",
        "User training & onboarding",
        "Go-live & post-implementation support"
      ]
    }
  },
  {
    id: 2,
    title: "Full Stack Web Development",
    shortDescription: "End-to-end web applications using React, .NET Core, and modern technologies.",
    icon: Code2,
    color: "from-blue-500 to-cyan-500",
    detailedContent: {
      overview: "I build complete web applications from frontend to backend, ensuring seamless integration and optimal performance.",
      technologies: ["React.js", "Next.js", ".NET Core", "Node.js", "Express.js", "MongoDB", "SQL Server", "PostgreSQL"],
      services: [
        "Custom web application development",
        "Progressive Web Apps (PWA)",
        "Single Page Applications (SPA)",
        "Responsive design & mobile-first approach",
        "Performance optimization & SEO",
        "Third-party API integration"
      ],
      process: [
        "Requirements gathering & analysis",
        "Architecture design & planning",
        "Agile development sprints",
        "Testing & quality assurance",
        "Deployment & maintenance"
      ],
      benefits: [
        "Scalable architecture for future growth",
        "99.9% uptime guarantee",
        "SEO-friendly applications",
        "Cross-browser compatibility"
      ]
    }
  },
  {
    id: 3,
    title: "API Development",
    shortDescription: "RESTful APIs and backend services with authentication and documentation.",
    icon: Server,
    color: "from-purple-500 to-pink-500",
    detailedContent: {
      overview: "Secure, scalable, and well-documented APIs that power your applications and services.",
      technologies: ["ASP.NET Core Web API", "Node.js/Express", "GraphQL", "REST API", "JWT", "OAuth 2.0", "Swagger/OpenAPI"],
      services: [
        "RESTful API design & development",
        "GraphQL API implementation",
        "API versioning & documentation",
        "Authentication & authorization",
        "Rate limiting & security",
        "API testing & monitoring"
      ],
      process: [
        "API requirements specification",
        "Endpoint design & documentation",
        "Implementation & testing",
        "Security hardening",
        "Deployment & monitoring"
      ],
      benefits: [
        "High performance & low latency",
        "Comprehensive documentation",
        "Enterprise-grade security",
        "Easy integration with frontend"
      ]
    }
  },
  {
    id: 4,
    title: "AI Integration & Automation",
    shortDescription: "Implement AI features like content generation, automation, and smart assistants.",
    icon: Brain,
    color: "from-green-500 to-teal-500",
    detailedContent: {
      overview: "Leverage cutting-edge AI technologies to automate tasks, generate content, and enhance user experiences.",
      technologies: ["OpenAI GPT-4", "Claude AI", "TensorFlow.js", "LangChain", "Hugging Face", "Custom AI Models"],
      services: [
        "Chatbot & virtual assistant development",
        "Content generation & summarization",
        "Image recognition & processing",
        "Predictive analytics",
        "Natural Language Processing (NLP)",
        "Workflow automation with AI"
      ],
      process: [
        "Use case identification",
        "AI model selection/training",
        "Integration & testing",
        "Fine-tuning & optimization",
        "Deployment & monitoring"
      ],
      benefits: [
        "24/7 automated customer support",
        "Reduced operational costs",
        "Enhanced user engagement",
        "Data-driven insights"
      ]
    }
  },
  {
    id: 5,
    title: "Dashboard & Analytics",
    shortDescription: "Interactive admin panels and data visualization dashboards.",
    icon: LayoutDashboard,
    color: "from-orange-500 to-red-500",
    detailedContent: {
      overview: "Powerful admin panels and analytics dashboards that give you complete control over your data.",
      technologies: ["React", "Chart.js", "D3.js", "Recharts", "Material-UI", "Tailwind CSS", "Redux Toolkit"],
      services: [
        "Admin panel development",
        "Real-time analytics dashboards",
        "Data visualization & charts",
        "User management systems",
        "Role-based access control",
        "Custom reporting tools"
      ],
      process: [
        "Dashboard requirements analysis",
        "UI/UX design",
        "Data integration setup",
        "Interactive chart implementation",
        "Testing & user feedback"
      ],
      benefits: [
        "Real-time data insights",
        "Intuitive user interface",
        "Customizable views",
        "Mobile-responsive design"
      ]
    }
  },
  {
    id: 6,
    title: "Business Web Applications",
    shortDescription: "Custom business applications for invoicing, inventory, and management.",
    icon: Building2,
    color: "from-indigo-500 to-purple-500",
    detailedContent: {
      overview: "Tailored business applications that streamline your operations and boost productivity.",
      technologies: ["React", ".NET Core", "SQL Server", "MongoDB", "Azure/AWS", "Docker", "Redis"],
      services: [
        "Inventory management systems",
        "Invoicing & billing software",
        "CRM (Customer Relationship Management)",
        "ERP (Enterprise Resource Planning)",
        "HR & payroll systems",
        "Project management tools"
      ],
      process: [
        "Business process analysis",
        "Custom software design",
        "Agile development",
        "Integration with existing systems",
        "Training & onboarding"
      ],
      benefits: [
        "30-50% efficiency improvement",
        "Reduced manual errors",
        "Centralized data management",
        "Scalable for business growth"
      ]
    }
  },
  {
    id: 7,
    title: "Workflow Automation",
    shortDescription: "Workflow automation and data processing tools for business efficiency.",
    icon: Bot,
    color: "from-rose-500 to-orange-500",
    detailedContent: {
      overview: "Automate repetitive tasks and complex workflows to save time and reduce errors.",
      technologies: ["Python", "Node.js", "Zapier", "Make.com", "Selenium", "Puppeteer", "Apache Airflow"],
      services: [
        "Workflow automation",
        "Data scraping & processing",
        "Email automation systems",
        "Report generation automation",
        "Document processing",
        "Integration with third-party tools"
      ],
      process: [
        "Process identification",
        "Automation feasibility study",
        "Tool selection & development",
        "Testing & validation",
        "Deployment & monitoring"
      ],
      benefits: [
        "70% time savings on repetitive tasks",
        "Zero human error",
        "24/7 automated operations",
        "ROI within 3-6 months"
      ]
    }
  }
];

const ServiceModal = ({ service, onClose }) => {
  if (!service) return null;

  const Icon = service.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div className="relative bg-white dark:bg-gray-900 rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp">
        {/* Close button */}
        <button
          onClick={onClose}
          className="sticky top-4 float-right mr-4 mt-4 p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors z-10"
        >
          <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>

        {/* Header */}
        <div className={`bg-gradient-to-r ${service.color} p-8 pt-12 rounded-t-2xl`}>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{service.title}</h2>
              <p className="text-white/90 mt-1">{service.shortDescription}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          {/* Overview */}
          <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-500" />
              Project Overview
            </h3>
            <p className="text-gray-700 dark:text-gray-300">{service.detailedContent.overview}</p>
          </div>

          {/* Problem Statement (if exists) */}
          {service.detailedContent.problemStatement && (
            <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                ❗ Problem Statement
              </h3>
              <p className="text-gray-700 dark:text-gray-300">{service.detailedContent.problemStatement}</p>
            </div>
          )}

          {/* Solution (if exists) */}
          {service.detailedContent.solution && (
            <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                💡 Solution
              </h3>
              <p className="text-gray-700 dark:text-gray-300">{service.detailedContent.solution}</p>
            </div>
          )}

          {/* Technologies */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              🛠️ Technologies Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {service.detailedContent.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Key Features */}
          {service.detailedContent.features && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                ⚙️ Key Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {service.detailedContent.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security Features */}
          {service.detailedContent.security && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                <Lock className="w-5 h-5 text-blue-500" />
                🔐 Security & Data Protection
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {service.detailedContent.security.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <Shield className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 dark:text-gray-400">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI Capabilities */}
          {service.detailedContent.aiCapabilities && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-500" />
                🤖 AI & Advanced Capabilities
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {service.detailedContent.aiCapabilities.map((capability, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <Sparkles className="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 dark:text-gray-400">{capability}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Process */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">📋 My Process</h3>
            <div className="space-y-2">
              {service.detailedContent.process.map((step, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                    {idx + 1}
                  </div>
                  <span className="text-gray-600 dark:text-gray-400">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Business Impact */}
          {service.detailedContent.businessImpact && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-500" />
                📈 Business Impact
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {service.detailedContent.businessImpact.map((impact, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <BarChart3 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 dark:text-gray-400">{impact}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Why Choose */}
          {service.detailedContent.whyChoose && (
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                🏆 Why Choose This Solution
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {service.detailedContent.whyChoose.map((reason, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-blue-500" />
                    <span className="text-gray-700 dark:text-gray-300">{reason}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Ideal For */}
          {service.detailedContent.idealFor && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" />
                🎯 Ideal For
              </h3>
              <div className="flex flex-wrap gap-2">
                {service.detailedContent.idealFor.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Benefits/Regular Services */}
          {service.detailedContent.benefits && !service.detailedContent.businessImpact && (
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Key Benefits</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {service.detailedContent.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-blue-500" />
                    <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA Button */}
          <div className="pt-4">
            <button
              onClick={() => {
                const contactSection = document.querySelector('#contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                  onClose();
                }
              }}
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
            >
              Get This Service →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ServicesSection = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <>
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-100 dark:bg-gray-800/50">
        <div className="max-w-6xl mx-auto">
          <SectionHeading 
            title="Services I Offer"
            subtitle="Professional services to help you build and scale your digital products"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  onClick={() => setSelectedService(service)}
                  className="group relative bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                >
                  {/* Gradient border effect */}
                  <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} style={{ padding: '2px' }}>
                    <div className="absolute inset-0 rounded-xl bg-white dark:bg-gray-800 m-[2px]"></div>
                  </div>
                  
                  <div className="relative">
                    <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${service.color} flex items-center justify-center mb-4`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                      {service.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {service.shortDescription}
                    </p>
                    
                    <div className="flex items-center text-blue-500 font-semibold text-sm group-hover:gap-2 transition-all">
                      Learn More <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modal */}
      <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />
    </>
  );
};

export default ServicesSection;