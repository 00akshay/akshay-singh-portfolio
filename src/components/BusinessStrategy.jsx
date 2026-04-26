// portfolio-app/src/components/BusinessStrategy.jsx
import React, { useState, useEffect, useRef } from 'react';
import SectionHeading from './SectionHeading';
import { 
  TrendingUp, 
  Target, 
  Rocket, 
  Brain, 
  BarChart3, 
  Users,
  Lightbulb,
  Zap,
  LineChart,
  Settings,
  Globe,
  Award,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  CheckCircle,
  Clock,
  DollarSign,
  Shield,
  Sparkles,
  MessageCircle,
  Calendar,
  FileText,
  Briefcase,
  Star,
  ArrowRight,
  Menu,
  X,
  Play,
  Pause,
  Quote,
  ThumbsUp,
  AlertCircle,
  PieChart,
  Cpu,
  Database,
  Cloud,
  Lock,
  Headphones,
  BookOpen,
  Gift,
  Coffee
} from 'lucide-react';

const BusinessStrategy = () => {
  const [expandedSection, setExpandedSection] = useState(null);
  const [activeTab, setActiveTab] = useState('approach');
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [animateNumbers, setAnimateNumbers] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  
  const testimonialInterval = useRef(null);
  const numbersRef = useRef(null);

  // ============ DATA DEFINITIONS (Moved to top before useEffect) ============
  
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechFlow Solutions",
      content: "The ERP implementation transformed our operations completely. We've seen a 40% increase in efficiency and our team loves the new system. The support team has been exceptional throughout the process.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
      name: "Michael Chen",
      role: "Operations Director, GreenLeaf Manufacturing",
      content: "From manual spreadsheets to automated workflows - the difference is night and day. Our inventory accuracy is now 99.9% and we've reduced stockouts by 85%. Best business decision we've made.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Emily Rodriguez",
      role: "CFO, Swift Retail Group",
      content: "The financial visibility we now have is incredible. Real-time dashboards and automated reporting have cut our month-end closing time from 2 weeks to 3 days.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/45.jpg"
    }
  ];

  const phases = [
    {
      title: "Phase 1: Foundation",
      timeline: "0–3 Months",
      icon: Settings,
      color: "from-blue-500 to-cyan-500",
      gradient: "blue",
      items: [
        "Set up ERP system",
        "Organize financial tracking",
        "Build basic sales & inventory workflows"
      ],
      detailed: {
        description: "Establish a solid technological and operational foundation for your business.",
        deliverables: [
          "Fully configured ERP system tailored to your business",
          "Chart of accounts and financial structure",
          "Basic inventory management setup",
          "User training and documentation",
          "Data migration from existing systems"
        ],
        successMetrics: [
          "System uptime: 99.9%",
          "Data accuracy: 100%",
          "User adoption rate: >90%",
          "Process automation: 30% reduction in manual work"
        ]
      }
    },
    {
      title: "Phase 2: Growth",
      timeline: "3–9 Months",
      icon: TrendingUp,
      color: "from-green-500 to-teal-500",
      gradient: "green",
      items: [
        "Automate operations",
        "Optimize sales process",
        "Improve customer management"
      ],
      detailed: {
        description: "Scale operations and optimize processes for increased efficiency and revenue.",
        deliverables: [
          "Automated workflows for key processes",
          "CRM integration and customer tracking",
          "Sales funnel optimization",
          "Performance dashboards",
          "Automated reporting system"
        ],
        successMetrics: [
          "Operational efficiency: +40%",
          "Sales conversion: +25%",
          "Customer satisfaction: >85%",
          "Response time: -50%"
        ]
      }
    },
    {
      title: "Phase 3: Scaling",
      timeline: "9–18 Months",
      icon: Rocket,
      color: "from-purple-500 to-pink-500",
      gradient: "purple",
      items: [
        "Advanced analytics & forecasting",
        "Multi-location / multi-user expansion",
        "AI-based insights for demand & revenue growth"
      ],
      detailed: {
        description: "Leverage advanced analytics and AI for exponential growth and market leadership.",
        deliverables: [
          "Predictive analytics models",
          "Multi-entity consolidation",
          "AI-powered demand forecasting",
          "Advanced security and compliance",
          "Custom mobile applications"
        ],
        successMetrics: [
          "Revenue growth: +50-100%",
          "Market share increase: +15%",
          "Customer retention: >90%",
          "ROI: 300%+ over 18 months"
        ]
      }
    }
  ];

  const approachSteps = [
    {
      step: 1,
      title: "Business Analysis",
      description: "Understand current workflow, challenges, and goals. Identify revenue leaks and inefficiencies.",
      icon: Target,
      detailed: {
        methods: [
          "Stakeholder interviews and workshops",
          "Current state process mapping",
          "Pain point identification",
          "Revenue and cost analysis",
          "Competitive benchmarking"
        ],
        tools: ["SWOT Analysis", "Process Mining", "ROI Calculator", "KPI Framework"],
        outcome: "Comprehensive business requirement document with actionable insights"
      }
    },
    {
      step: 2,
      title: "ERP Implementation Strategy",
      description: "Map business processes into ERP (Finance, Sales, Inventory). Customize system based on industry needs.",
      icon: Settings,
      detailed: {
        methods: [
          "Process-to-system mapping",
          "Customization requirements analysis",
          "Integration planning",
          "Data migration strategy",
          "User role definition"
        ],
        tools: ["Microsoft Dynamics NAV", "Power Platform", "Azure Integration", "API Gateway"],
        outcome: "Tailored ERP solution blueprint with 12-week implementation roadmap"
      }
    },
    {
      step: 3,
      title: "Automation & Optimization",
      description: "Replace manual tasks with automated workflows. Improve speed, accuracy, and productivity.",
      icon: Zap,
      detailed: {
        methods: [
          "Task automation identification",
          "Workflow design and testing",
          "Bottleneck elimination",
          "Performance optimization",
          "Continuous improvement framework"
        ],
        tools: ["Power Automate", "RPA Tools", "Custom Scripts", "AI Models"],
        outcome: "70% reduction in manual processing time and zero-error operations"
      }
    },
    {
      step: 4,
      title: "Data-Driven Decision System",
      description: "Real-time dashboards and reports. KPI tracking (sales, profit, inventory turnover).",
      icon: BarChart3,
      detailed: {
        methods: [
          "KPI framework development",
          "Real-time data pipeline setup",
          "Dashboard design and implementation",
          "Alert and notification system",
          "Predictive analytics integration"
        ],
        tools: ["Power BI", "Tableau", "Custom Dashboards", "AI Analytics"],
        outcome: "Real-time business intelligence with 99% data accuracy"
      }
    }
  ];

  const advantages = [
    {
      title: "Predict sales trends and demand",
      icon: LineChart,
      color: "from-orange-500 to-red-500",
      description: "AI-powered forecasting with 95% accuracy",
      roi: "30% reduction in inventory costs",
      detailed: "Our machine learning algorithms analyze historical sales data, seasonal patterns, and market trends to predict future demand with 95% accuracy, helping you optimize inventory levels and reduce carrying costs."
    },
    {
      title: "Identify high-performing products/services",
      icon: Award,
      color: "from-yellow-500 to-orange-500",
      description: "Real-time profitability analysis",
      roi: "25% increase in profit margins",
      detailed: "Real-time profitability analysis across products, customers, and channels helps you focus resources on your most profitable offerings and customer segments."
    },
    {
      title: "Automate alerts for business risks",
      icon: Brain,
      color: "from-red-500 to-pink-500",
      description: "Proactive risk management system",
      roi: "50% reduction in business losses",
      detailed: "Automated alerts for unusual patterns, cash flow issues, and compliance deviations enable proactive risk mitigation before problems escalate."
    },
    {
      title: "Improve decision-making with intelligent insights",
      icon: Lightbulb,
      color: "from-purple-500 to-indigo-500",
      description: "Data-driven strategic planning",
      roi: "40% faster decision-making",
      detailed: "Intelligent insights and predictive analytics reduce decision time from weeks to hours, enabling agile responses to market changes."
    }
  ];

  const caseStudies = [
    {
      company: "Manufacturing SME",
      industry: "Manufacturing",
      challenge: "Manual inventory tracking leading to 20% stockouts and 15% excess inventory",
      solution: "Implemented ERP with automated inventory management, barcode scanning, and demand forecasting",
      result: "Reduced stockouts by 85%, decreased inventory holding costs by 30%, increased efficiency by 40%",
      roi: "300% ROI in 12 months",
      image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=400&h=250&fit=crop",
      metrics: [
        { label: "Stockout Reduction", value: "85%" },
        { label: "Cost Savings", value: "30%" },
        { label: "Efficiency Gain", value: "40%" }
      ]
    },
    {
      company: "Retail Chain",
      industry: "Retail",
      challenge: "Disconnected sales and finance systems causing reporting delays and data inconsistencies",
      solution: "Integrated ERP with POS and accounting systems, real-time data synchronization",
      result: "Real-time financial visibility, 50% faster reporting, 99.9% data accuracy",
      roi: "200% ROI in 8 months",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=250&fit=crop",
      metrics: [
        { label: "Reporting Speed", value: "+50%" },
        { label: "Data Accuracy", value: "99.9%" },
        { label: "Customer Satisfaction", value: "+35%" }
      ]
    },
    {
      company: "Service Provider",
      industry: "Services",
      challenge: "Inefficient project and resource management leading to revenue leakage",
      solution: "ERP-based project management, resource allocation, and automated billing system",
      result: "35% increase in billable hours, 45% faster invoicing, 28% higher profit margins",
      roi: "250% ROI in 10 months",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop",
      metrics: [
        { label: "Billable Hours", value: "+35%" },
        { label: "Invoicing Speed", value: "+45%" },
        { label: "Profit Margin", value: "+28%" }
      ]
    }
  ];

  const faqs = [
    {
      question: "How long does ERP implementation take?",
      answer: "Typical implementation takes 3-6 months for SMEs, depending on complexity. We follow an agile approach with milestone-based delivery. For larger enterprises, it may take 6-12 months.",
      category: "timeline"
    },
    {
      question: "What's the ROI timeframe?",
      answer: "Most clients see positive ROI within 6-12 months through cost savings and efficiency gains. Many achieve breakeven within the first year and see 200-300% ROI over 18-24 months.",
      category: "roi"
    },
    {
      question: "Do you provide training and support?",
      answer: "Yes, we provide comprehensive training, documentation, and ongoing support including 24/7 emergency assistance. Our support includes dedicated account manager, regular health checks, and priority ticket resolution.",
      category: "support"
    },
    {
      question: "Can you integrate with existing systems?",
      answer: "Absolutely! We specialize in seamless integration with existing tools, CRMs, legacy systems, and third-party APIs. Our integration framework supports REST APIs, SOAP, ODBC, and custom connectors.",
      category: "integration"
    },
    {
      question: "Is the ERP cloud-based or on-premise?",
      answer: "We offer both options. Cloud-based ERP (Microsoft Dynamics 365 Business Central) provides lower upfront costs and automatic updates. On-premise offers full control for regulated industries.",
      category: "deployment"
    },
    {
      question: "What industries do you specialize in?",
      answer: "We have deep expertise in manufacturing, retail, distribution, professional services, e-commerce, and wholesale. Our solutions are customizable for any industry vertical.",
      category: "industry"
    }
  ];

  const stats = [
    { label: "Businesses Transformed", value: 500, suffix: "+", icon: Users },
    { label: "Average ROI", value: 250, suffix: "%", icon: TrendingUp },
    { label: "Efficiency Gain", value: 45, suffix: "%", icon: Zap },
    { label: "Customer Satisfaction", value: 98, suffix: "%", icon: Star }
  ];

  const techStack = [
    { name: "Microsoft Dynamics 365", icon: Database, color: "blue" },
    { name: "Power BI Analytics", icon: BarChart3, color: "yellow" },
    { name: "Azure Cloud", icon: Cloud, color: "blue" },
    { name: "Power Automate", icon: Zap, color: "purple" },
    { name: "AI & Machine Learning", icon: Brain, color: "green" },
    { name: "Enterprise Security", icon: Lock, color: "red" }
  ];

  // ============ useEffect Hooks (Now after data definitions) ============
  
  // Intersection Observer for number animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setAnimateNumbers(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    
    if (numbersRef.current) {
      observer.observe(numbersRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    if (isAutoPlaying && testimonials.length > 0) {
      testimonialInterval.current = setInterval(() => {
        setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
    }
    return () => {
      if (testimonialInterval.current) {
        clearInterval(testimonialInterval.current);
      }
    };
  }, [isAutoPlaying, testimonials.length]);

  // ============ Helper Functions ============
  
  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setShowSuccessModal(true);
    setTimeout(() => setShowSuccessModal(false), 3000);
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  // Animated counter component
  const AnimatedCounter = ({ target, suffix = '%' }) => {
    const [count, setCount] = useState(0);
    
    useEffect(() => {
      if (animateNumbers) {
        let start = 0;
        const duration = 2000;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
          start += increment;
          if (start >= target) {
            setCount(target);
            clearInterval(timer);
          } else {
            setCount(Math.floor(start));
          }
        }, 16);
        return () => clearInterval(timer);
      }
    }, [animateNumbers, target]);
    
    return <span>{count}{suffix}</span>;
  };

  // ============ JSX Return ============
  
  return (
    <section id="business-strategy" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 dark:bg-purple-900/20 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 dark:bg-blue-900/20 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-4xl">
          <div className="absolute top-20 left-10 w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
          <div className="absolute bottom-20 right-10 w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
          <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-green-400 rounded-full animate-bounce"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading 
          title="📊 Business Planning & Startup Growth Strategy"
          subtitle="Transform your operations using ERP-driven systems for faster growth, smarter decisions, and long-term scalability"
        />

        {/* Vision Section with CTA - Enhanced */}
        <div className="mb-16 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Rocket className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold">🚀 Vision 2025</h2>
              </div>
              <p className="text-lg mb-4 text-white/90 leading-relaxed">
                To help startups and growing businesses transform their operations using ERP-driven systems, 
                enabling faster growth, smarter decisions, and long-term scalability.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/20 rounded-full text-sm">
                  <CheckCircle className="w-3 h-3" /> 500+ Businesses
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/20 rounded-full text-sm">
                  <TrendingUp className="w-3 h-3" /> 250% Avg ROI
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/20 rounded-full text-sm">
                  <Globe className="w-3 h-3" /> Global Reach
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all hover:scale-105 group"
              >
                Start Your Transformation <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="inline-flex items-center gap-2 bg-transparent border border-white/30 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all">
                <Play className="w-4 h-4" /> Watch Demo Video
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation for Main Sections */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl max-w-md mx-auto">
            {[
              { id: 'approach', label: '📋 Approach', icon: Target },
              { id: 'strategy', label: '📈 Strategy', icon: TrendingUp },
              { id: 'ai', label: '🤖 AI Advantage', icon: Brain },
              { id: 'stories', label: '📚 Stories', icon: Briefcase }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-white dark:bg-gray-900 text-blue-600 dark:text-blue-400 shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Content based on Active Tab */}
        <div className="mb-16 transition-all duration-300">
          {activeTab === 'approach' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                🎯 Business Planning Approach
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {approachSteps.map((step) => {
                  const Icon = step.icon;
                  const isExpanded = expandedSection === `approach-${step.step}`;
                  return (
                    <div
                      key={step.step}
                      className="relative group bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                      onClick={() => toggleSection(`approach-${step.step}`)}
                    >
                      <div className="absolute -top-4 left-6 w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg">
                        {step.step}
                      </div>
                      <div className="mt-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          {step.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 leading-relaxed">
                          {step.description}
                        </p>
                        <div className="flex items-center text-blue-500 text-sm">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          <span className="ml-1">{isExpanded ? "Show less" : "Learn more"}</span>
                        </div>
                        
                        {/* Expanded Content */}
                        {isExpanded && (
                          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 space-y-3 animate-fadeIn">
                            <div>
                              <h4 className="font-semibold text-gray-800 dark:text-gray-200 text-sm mb-2">Methods:</h4>
                              <ul className="space-y-1">
                                {step.detailed.methods.map((method, idx) => (
                                  <li key={idx} className="flex items-start gap-2 text-xs text-gray-600 dark:text-gray-400">
                                    <CheckCircle className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span>{method}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-800 dark:text-gray-200 text-sm mb-2">Tools:</h4>
                              <div className="flex flex-wrap gap-1">
                                {step.detailed.tools.map((tool, idx) => (
                                  <span key={idx} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs">
                                    {tool}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded">
                              <p className="text-xs text-gray-700 dark:text-gray-300">
                                <strong>Outcome:</strong> {step.detailed.outcome}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'strategy' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                📈 Startup Growth Strategy
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {phases.map((phase, idx) => {
                  const Icon = phase.icon;
                  const isExpanded = expandedSection === `phase-${idx}`;
                  return (
                    <div
                      key={idx}
                      className={`bg-gradient-to-br ${phase.color} rounded-xl p-6 text-white shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 group`}
                      onClick={() => toggleSection(`phase-${idx}`)}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-white/20 rounded-lg group-hover:scale-110 transition-transform">
                          <Icon className="w-8 h-8" />
                        </div>
                        <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full flex items-center gap-1 backdrop-blur-sm">
                          <Clock className="w-3 h-3" />
                          {phase.timeline}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-4">{phase.title}</h3>
                      <ul className="space-y-2">
                        {phase.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <span className="text-white/80">•</span>
                            <span className="text-white/90">{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex items-center text-white/80 text-sm">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        <span className="ml-1">{isExpanded ? "Show less" : "View details"}</span>
                      </div>

                      {/* Expanded Detailed Content */}
                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t border-white/20 space-y-3 animate-fadeIn">
                          <p className="text-sm text-white/90 leading-relaxed">{phase.detailed.description}</p>
                          <div>
                            <h4 className="font-semibold text-sm mb-2">Key Deliverables:</h4>
                            <ul className="space-y-1">
                              {phase.detailed.deliverables.map((deliverable, i) => (
                                <li key={i} className="flex items-start gap-2 text-xs text-white/80">
                                  <CheckCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                  <span>{deliverable}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="bg-white/10 rounded p-2">
                            <h4 className="font-semibold text-sm mb-1">Success Metrics:</h4>
                            {phase.detailed.successMetrics.map((metric, i) => (
                              <div key={i} className="flex items-center gap-2 text-xs">
                                <Star className="w-3 h-3" />
                                <span>{metric}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'ai' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center flex items-center justify-center gap-2">
                <Brain className="w-8 h-8 text-purple-500" />
                🤖 AI-Driven Growth Advantage
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {advantages.map((advantage, idx) => {
                  const Icon = advantage.icon;
                  const isHovered = hoveredCard === idx;
                  return (
                    <div
                      key={idx}
                      className={`bg-gradient-to-r ${advantage.color} rounded-xl p-6 text-white shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer transform hover:-translate-y-1`}
                      onMouseEnter={() => setHoveredCard(idx)}
                      onMouseLeave={() => setHoveredCard(null)}
                      onClick={scrollToContact}
                    >
                      <div className="p-2 bg-white/20 rounded-lg w-fit mb-3 group-hover:scale-110 transition-transform">
                        <Icon className="w-8 h-8" />
                      </div>
                      <p className="font-semibold mb-2 text-lg">{advantage.title}</p>
                      <p className="text-sm text-white/80 mb-2">{advantage.description}</p>
                      <div className="flex items-center gap-1 text-sm font-bold">
                        <DollarSign className="w-4 h-4" />
                        <span>ROI: {advantage.roi}</span>
                      </div>
                      {isHovered && (
                        <div className="mt-3 pt-3 border-t border-white/20 text-xs text-white/90 animate-fadeIn">
                          {advantage.detailed}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'stories' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center flex items-center justify-center gap-2">
                <Briefcase className="w-8 h-8 text-blue-500" />
                📚 Success Stories
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {caseStudies.map((study, idx) => (
                  <div
                    key={idx}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer transform hover:-translate-y-1 overflow-hidden group"
                    onClick={() => setSelectedCaseStudy(study)}
                  >
                    <div className="h-40 overflow-hidden">
                      <img src={study.image} alt={study.company} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-gray-900 dark:text-white">{study.company}</h3>
                        <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs rounded-full">
                          {study.industry}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                        <strong>Challenge:</strong> {study.challenge}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {study.metrics.map((metric, i) => (
                          <span key={i} className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded-full">
                            {metric.label}: {metric.value}
                          </span>
                        ))}
                      </div>
                      <p className="text-sm font-bold text-green-600 dark:text-green-400 mt-3">
                        {study.roi}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Stats Section with Animated Counters */}
        <div ref={numbersRef} className="mb-16 bg-gradient-to-r from-gray-900 to-gray-800 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="text-center group">
                  <div className="inline-flex p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-white mb-2">
                    {animateNumbers ? (
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    ) : (
                      `0${stat.suffix}`
                    )}
                  </div>
                  <p className="text-gray-300 text-sm">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Revenue & Efficiency Impact - Enhanced */}
        <div className="mb-16 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center flex items-center justify-center gap-2">
            <DollarSign className="w-8 h-8 text-green-500" />
            💰 Revenue & Efficiency Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="text-4xl font-bold text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform inline-block">
                {animateNumbers ? <AnimatedCounter target={40} suffix="%" /> : "0%"}
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">Cost Reduction</p>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1 mt-2">
                <div className="bg-green-500 h-1 rounded-full transition-all duration-1000" style={{ width: animateNumbers ? '40%' : '0%' }}></div>
              </div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform inline-block">
                {animateNumbers ? <AnimatedCounter target={50} suffix="%" /> : "0%"}
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">Revenue Increase</p>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1 mt-2">
                <div className="bg-blue-500 h-1 rounded-full transition-all duration-1000" style={{ width: animateNumbers ? '50%' : '0%' }}></div>
              </div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform inline-block">
                {animateNumbers ? <AnimatedCounter target={30} suffix="%" /> : "0%"}
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">Loss Minimization</p>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1 mt-2">
                <div className="bg-purple-500 h-1 rounded-full transition-all duration-1000" style={{ width: animateNumbers ? '30%' : '0%' }}></div>
              </div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-bold text-orange-600 dark:text-orange-400 group-hover:scale-110 transition-transform inline-block">
                {animateNumbers ? <AnimatedCounter target={3} suffix="x" /> : "0x"}
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">Faster Decisions</p>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1 mt-2">
                <div className="bg-orange-500 h-1 rounded-full transition-all duration-1000" style={{ width: animateNumbers ? '75%' : '0%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center flex items-center justify-center gap-2">
            <Cpu className="w-8 h-8 text-blue-500" />
            🔧 Enterprise Technology Stack
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {techStack.map((tech, idx) => {
              const Icon = tech.icon;
              const colorClasses = {
                blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800",
                yellow: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800",
                purple: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800",
                green: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 border-green-200 dark:border-green-800",
                red: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800"
              };
              return (
                <div key={idx} className={`flex items-center gap-2 px-4 py-2 rounded-full border ${colorClasses[tech.color]} hover:scale-105 transition-transform cursor-pointer`}>
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{tech.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center flex items-center justify-center gap-2">
            <Users className="w-8 h-8 text-blue-500" />
            ⭐ What Our Clients Say
          </h2>
          <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl">
            <Quote className="absolute top-6 right-6 w-12 h-12 text-gray-200 dark:text-gray-700" />
            <div className="flex flex-col items-center text-center">
              <img
                src={testimonials[testimonialIndex].image}
                alt={testimonials[testimonialIndex].name}
                className="w-20 h-20 rounded-full object-cover border-4 border-blue-500 mb-4"
              />
              <div className="flex gap-1 mb-3">
                {[...Array(testimonials[testimonialIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 dark:text-gray-300 text-lg italic mb-6 max-w-2xl">
                "{testimonials[testimonialIndex].content}"
              </p>
              <h4 className="font-bold text-gray-900 dark:text-white">{testimonials[testimonialIndex].name}</h4>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{testimonials[testimonialIndex].role}</p>
            </div>
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setTestimonialIndex(idx);
                    setIsAutoPlaying(false);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === testimonialIndex ? 'w-6 bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="absolute bottom-6 right-6 p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
            >
              {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* FAQ Section - Accordion Style */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center flex items-center justify-center gap-2">
            <MessageCircle className="w-8 h-8 text-blue-500" />
            ❓ Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq, idx) => {
              const isExpanded = expandedSection === `faq-${idx}`;
              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-md cursor-pointer hover:shadow-lg transition-all"
                  onClick={() => toggleSection(`faq-${idx}`)}
                >
                  <div className="flex justify-between items-center p-5">
                    <h3 className="font-semibold text-gray-900 dark:text-white pr-4">{faq.question}</h3>
                    {isExpanded ? <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />}
                  </div>
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-0 border-t border-gray-100 dark:border-gray-700">
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{faq.answer}</p>
                      {idx === 0 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            scrollToContact();
                          }}
                          className="mt-3 inline-flex items-center gap-2 text-blue-500 text-sm hover:underline"
                        >
                          Get consultation <ExternalLink className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Why This Strategy Works - Enhanced Grid */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            🏆 Why This Strategy Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="group flex items-start gap-4 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Globe className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Combines ERP + Business Thinking</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Not just software, but real business transformation with strategic alignment</p>
                <div className="mt-2 flex items-center text-green-600 text-sm">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  <span>Proven methodology backed by 500+ implementations</span>
                </div>
              </div>
            </div>
            <div className="group flex items-start gap-4 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-green-500 to-teal-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Target className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Focused on Real Business Outcomes</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Profit, growth, and efficiency at the core with measurable KPIs</p>
                <div className="mt-2 flex items-center text-green-600 text-sm">
                  <BarChart3 className="w-4 h-4 mr-1" />
                  <span>Data-driven results with 98% client satisfaction</span>
                </div>
              </div>
            </div>
            <div className="group flex items-start gap-4 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Rocket className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Scalable for Startups → Enterprises</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Grows with your business needs from 10 to 10,000+ users</p>
                <div className="mt-2 flex items-center text-green-600 text-sm">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span>Future-proof solution with unlimited scalability</span>
                </div>
              </div>
            </div>
            <div className="group flex items-start gap-4 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Built on Modern ERP</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Microsoft Dynamics NAV / Business Central with enterprise-grade security</p>
                <div className="mt-2 flex items-center text-green-600 text-sm">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  <span>Microsoft Gold Partner with ISO 27001 certified</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Resource Section - Free Downloads */}
        <div className="mb-16 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center flex items-center justify-center gap-2">
            <Gift className="w-8 h-8 text-orange-500" />
            🎁 Free Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-5 text-center hover:shadow-lg transition-all cursor-pointer group">
              <FileText className="w-12 h-12 text-blue-500 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-gray-900 dark:text-white">ERP Implementation Guide</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Step-by-step 50-page guide</p>
              <button className="mt-3 text-blue-500 text-sm font-medium group-hover:underline">Download PDF →</button>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-5 text-center hover:shadow-lg transition-all cursor-pointer group">
              <BarChart3 className="w-12 h-12 text-green-500 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-gray-900 dark:text-white">ROI Calculator</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Excel-based ROI calculator</p>
              <button className="mt-3 text-blue-500 text-sm font-medium group-hover:underline">Download Excel →</button>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-5 text-center hover:shadow-lg transition-all cursor-pointer group">
              <CheckCircle className="w-12 h-12 text-purple-500 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-gray-900 dark:text-white">Readiness Assessment</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">30-point digital maturity check</p>
              <button className="mt-3 text-blue-500 text-sm font-medium group-hover:underline">Start Assessment →</button>
            </div>
          </div>
        </div>

        {/* Ideal Clients with Enhanced CTA */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 md:p-10 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
          
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center flex items-center justify-center gap-2">
            <Users className="w-8 h-8" />
            🎯 Ideal Clients
          </h2>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <span className="px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm text-sm font-medium">
              🚀 Startups looking to scale fast
            </span>
            <span className="px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm text-sm font-medium">
              📈 Small & medium businesses
            </span>
            <span className="px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm text-sm font-medium">
              🔄 Companies shifting from manual to digital
            </span>
            <span className="px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm text-sm font-medium">
              💼 Enterprises seeking modernization
            </span>
          </div>
          
          <div className="text-center">
            <button
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 bg-white text-indigo-600 px-8 py-4 rounded-lg font-bold hover:shadow-xl transition-all hover:scale-105 group text-lg"
            >
              <Calendar className="w-5 h-5" />
              Schedule Free Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-sm text-white/80 mt-4 flex items-center justify-center gap-2">
              <Clock className="w-4 h-4" />
              Limited slots available for Q1 2025 implementation
            </p>
          </div>
        </div>
      </div>

      {/* Contact Form Modal integrated into section - Inline Form Section */}
      <div id="contact-form-section" className="mt-16 max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 text-center flex items-center justify-center gap-2">
          <Coffee className="w-6 h-6 text-blue-500" />
          Ready to Transform Your Business?
        </h3>
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="john@company.com"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Company Name</label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="Your Company"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="Tell us about your business needs..."
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all hover:scale-[1.02]"
          >
            Send Message <ArrowRight className="inline ml-2 w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed bottom-5 right-5 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-slideIn z-50">
          <CheckCircle className="w-5 h-5" />
          <span>Message sent! We'll contact you shortly.</span>
        </div>
      )}

      {/* Case Study Modal */}
      {selectedCaseStudy && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fadeIn" onClick={() => setSelectedCaseStudy(null)}>
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <img src={selectedCaseStudy.image} alt={selectedCaseStudy.company} className="w-full h-64 object-cover rounded-t-2xl" />
              <button onClick={() => setSelectedCaseStudy(null)} className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-black/70">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{selectedCaseStudy.company}</h2>
              <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm mb-4">{selectedCaseStudy.industry}</span>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2"><AlertCircle className="w-5 h-5 text-red-500" /> Challenge</h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">{selectedCaseStudy.challenge}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2"><Lightbulb className="w-5 h-5 text-yellow-500" /> Solution</h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">{selectedCaseStudy.solution}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2"><TrendingUp className="w-5 h-5 text-green-500" /> Results</h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">{selectedCaseStudy.result}</p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2"><DollarSign className="w-5 h-5 text-green-500" /> ROI</h3>
                  <p className="text-green-600 dark:text-green-400 text-xl font-bold mt-1">{selectedCaseStudy.roi}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {selectedCaseStudy.metrics.map((metric, i) => (
                    <div key={i} className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg text-center flex-1">
                      <div className="text-xl font-bold text-blue-600 dark:text-blue-400">{metric.value}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={scrollToContact}
                className="mt-6 w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Get Similar Results → 
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default BusinessStrategy;