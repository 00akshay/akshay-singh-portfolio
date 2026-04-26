// portfolio-app/src/components/SkillsSection.jsx
import React, { useState, useEffect, useRef } from 'react';
import { 
  Code2, 
  Database, 
  Server, 
  Brain, 
  Rocket, 
  Wrench, 
  Users,
  TrendingUp,
  Sparkles,
  ChevronRight,
  Zap,
  Shield,
  Target,
  Award,
  BarChart3,
  Clock,
  CheckCircle2,
  Star,
  Cpu,
  Cloud,
  GitBranch,
  Palette,
  Globe,
  Lock,
  Gauge,
  Lightbulb
} from 'lucide-react';

const SkillsSection = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [animatedSkills, setAnimatedSkills] = useState({});
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          // Animate all skills when section comes into view
          const timeouts = {};
          skillCategories.forEach((category, catIdx) => {
            category.skills.forEach((_, skillIdx) => {
              const key = `${catIdx}-${skillIdx}`;
              timeouts[key] = setTimeout(() => {
                setAnimatedSkills(prev => ({ ...prev, [key]: true }));
              }, skillIdx * 100);
            });
          });
          return () => {
            Object.values(timeouts).forEach(clearTimeout);
          };
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Palette className="w-6 h-6" />,
      iconEmoji: "🎨",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30",
      skills: [
        { name: "React.js", percentage: 90, color: "from-blue-500 to-cyan-500", experience: "3+ years", level: "Expert", emoji: "⚛️" },
        { name: "Next.js", percentage: 75, color: "from-blue-500 to-cyan-500", experience: "1+ years", level: "Advanced", emoji: "▲" },
        { name: "JavaScript (ES6+)", percentage: 88, color: "from-blue-500 to-cyan-500", experience: "4+ years", level: "Expert", emoji: "📜" },
        { name: "TypeScript", percentage: 70, color: "from-blue-500 to-cyan-500", experience: "1+ years", level: "Advanced", emoji: "📘" },
        { name: "HTML5/CSS3", percentage: 90, color: "from-blue-500 to-cyan-500", experience: "4+ years", level: "Expert", emoji: "🌐" },
        { name: "Tailwind CSS", percentage: 85, color: "from-blue-500 to-cyan-500", experience: "2+ years", level: "Advanced", emoji: "🌊" },
        { name: "Bootstrap", percentage: 80, color: "from-blue-500 to-cyan-500", experience: "3+ years", level: "Advanced", emoji: "📱" },
        { name: "Redux Toolkit", percentage: 75, color: "from-blue-500 to-cyan-500", experience: "2+ years", level: "Advanced", emoji: "🔄" }
      ]
    },
    {
      title: "Backend Development",
      icon: <Server className="w-6 h-6" />,
      iconEmoji: "⚙️",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30",
      skills: [
        { name: ".NET Core 6/8", percentage: 85, color: "from-purple-500 to-pink-500", experience: "2+ years", level: "Advanced", emoji: "🔷" },
        { name: "ASP.NET Core Web API", percentage: 82, color: "from-purple-500 to-pink-500", experience: "2+ years", level: "Advanced", emoji: "🔌" },
        { name: "Entity Framework Core", percentage: 80, color: "from-purple-500 to-pink-500", experience: "2+ years", level: "Advanced", emoji: "🗃️" },
        { name: "Node.js", percentage: 78, color: "from-purple-500 to-pink-500", experience: "2+ years", level: "Advanced", emoji: "🟢" },
        { name: "Express.js", percentage: 75, color: "from-purple-500 to-pink-500", experience: "2+ years", level: "Advanced", emoji: "🚂" },
        { name: "Python", percentage: 70, color: "from-purple-500 to-pink-500", experience: "1+ years", level: "Intermediate", emoji: "🐍" },
        { name: "RESTful API Design", percentage: 88, color: "from-purple-500 to-pink-500", experience: "3+ years", level: "Expert", emoji: "🔗" },
        { name: "JWT Authentication", percentage: 85, color: "from-purple-500 to-pink-500", experience: "2+ years", level: "Advanced", emoji: "🔐" }
      ]
    },
    {
      title: "Database Management",
      icon: <Database className="w-6 h-6" />,
      iconEmoji: "🗄️",
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30",
      skills: [
        { name: "Microsoft SQL Server", percentage: 85, color: "from-green-500 to-emerald-500", experience: "3+ years", level: "Advanced", emoji: "🔷" },
        { name: "MongoDB", percentage: 75, color: "from-green-500 to-emerald-500", experience: "2+ years", level: "Advanced", emoji: "🍃" },
        { name: "PostgreSQL", percentage: 70, color: "from-green-500 to-emerald-500", experience: "1+ years", level: "Intermediate", emoji: "🐘" },
        { name: "MySQL", percentage: 78, color: "from-green-500 to-emerald-500", experience: "2+ years", level: "Advanced", emoji: "🐬" },
        { name: "Firebase Firestore", percentage: 65, color: "from-green-500 to-emerald-500", experience: "1+ years", level: "Intermediate", emoji: "🔥" },
        { name: "Database Optimization", percentage: 75, color: "from-green-500 to-emerald-500", experience: "2+ years", level: "Advanced", emoji: "⚡" }
      ]
    },
    {
      title: "🤖 AI & Modern Technologies",
      icon: <Brain className="w-6 h-6" />,
      iconEmoji: "🤖",
      color: "from-orange-500 to-red-500",
      bgColor: "bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30",
      skills: [
        { name: "OpenAI GPT-4/5 API", percentage: 85, color: "from-orange-500 to-red-500", experience: "2+ years", level: "Advanced", emoji: "🧠" },
        { name: "AI Integration Architecture", percentage: 82, color: "from-orange-500 to-red-500", experience: "2+ years", level: "Advanced", emoji: "🏗️" },
        { name: "LangChain & LLM Orchestration", percentage: 70, color: "from-orange-500 to-red-500", experience: "1+ years", level: "Intermediate", emoji: "⛓️" },
        { name: "Prompt Engineering & Design", percentage: 85, color: "from-orange-500 to-red-500", experience: "2+ years", level: "Advanced", emoji: "✍️" },
        { name: "RAG (Retrieval Augmented Generation)", percentage: 75, color: "from-orange-500 to-red-500", experience: "1+ years", level: "Advanced", emoji: "📚" },
        { name: "AI Agent Development", percentage: 68, color: "from-orange-500 to-red-500", experience: "6+ months", level: "Intermediate", emoji: "🤖" },
        { name: "Vector Databases", percentage: 65, color: "from-orange-500 to-red-500", experience: "6+ months", level: "Intermediate", emoji: "📊" },
        { name: "AI Workflow Automation", percentage: 80, color: "from-orange-500 to-red-500", experience: "2+ years", level: "Advanced", emoji: "⚙️" }
      ]
    },
    {
      title: "🚀 Next-Gen AI Integration",
      icon: <Rocket className="w-6 h-6" />,
      iconEmoji: "🚀",
      color: "from-pink-500 to-rose-500",
      bgColor: "bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-950/30 dark:to-rose-950/30",
      skills: [
        { name: "Multi-Modal AI Systems", percentage: 65, color: "from-pink-500 to-rose-500", experience: "Learning", level: "Learning", emoji: "🎭" },
        { name: "Edge AI Deployment", percentage: 60, color: "from-pink-500 to-rose-500", experience: "Learning", level: "Learning", emoji: "🌐" },
        { name: "AI Agent Orchestration", percentage: 62, color: "from-pink-500 to-rose-500", experience: "Learning", level: "Learning", emoji: "🎭" },
        { name: "Legacy System AI Migration", percentage: 70, color: "from-pink-500 to-rose-500", experience: "1+ years", level: "Intermediate", emoji: "🔄" },
        { name: "Responsible AI Implementation", percentage: 75, color: "from-pink-500 to-rose-500", experience: "1+ years", level: "Advanced", emoji: "⚖️" },
        { name: "AI-Augmented Development", percentage: 85, color: "from-pink-500 to-rose-500", experience: "2+ years", level: "Advanced", emoji: "💪" },
        { name: "Custom LLM Fine-tuning", percentage: 55, color: "from-pink-500 to-rose-500", experience: "Learning", level: "Learning", emoji: "🔧" }
      ]
    },
    {
      title: "DevOps & Tools",
      icon: <Wrench className="w-6 h-6" />,
      iconEmoji: "🛠️",
      color: "from-indigo-500 to-purple-500",
      bgColor: "bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30",
      skills: [
        { name: "Git/GitHub", percentage: 88, color: "from-indigo-500 to-purple-500", experience: "3+ years", level: "Expert", emoji: "📦" },
        { name: "Docker", percentage: 65, color: "from-indigo-500 to-purple-500", experience: "1+ years", level: "Intermediate", emoji: "🐳" },
        { name: "Azure DevOps", percentage: 70, color: "from-indigo-500 to-purple-500", experience: "1+ years", level: "Intermediate", emoji: "☁️" },
        { name: "CI/CD Pipelines", percentage: 65, color: "from-indigo-500 to-purple-500", experience: "1+ years", level: "Intermediate", emoji: "🔄" },
        { name: "Postman/API Testing", percentage: 85, color: "from-indigo-500 to-purple-500", experience: "3+ years", level: "Advanced", emoji: "📮" },
        { name: "VS Code/Visual Studio", percentage: 90, color: "from-indigo-500 to-purple-500", experience: "4+ years", level: "Expert", emoji: "💻" },
        { name: "Swagger/OpenAPI", percentage: 80, color: "from-indigo-500 to-purple-500", experience: "2+ years", level: "Advanced", emoji: "📝" }
      ]
    },
    {
      title: "Soft Skills",
      icon: <Users className="w-6 h-6" />,
      iconEmoji: "💼",
      color: "from-rose-500 to-pink-500",
      bgColor: "bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-950/30 dark:to-pink-950/30",
      skills: [
        { name: "Problem Solving", percentage: 90, color: "from-rose-500 to-pink-500", experience: "Expert", level: "Expert", emoji: "🧩" },
        { name: "Team Collaboration", percentage: 85, color: "from-rose-500 to-pink-500", experience: "Expert", level: "Expert", emoji: "🤝" },
        { name: "Communication", percentage: 85, color: "from-rose-500 to-pink-500", experience: "Advanced", level: "Advanced", emoji: "💬" },
        { name: "Project Management", percentage: 75, color: "from-rose-500 to-pink-500", experience: "Intermediate", level: "Intermediate", emoji: "📋" },
        { name: "Agile/Scrum", percentage: 80, color: "from-rose-500 to-pink-500", experience: "2+ years", level: "Advanced", emoji: "🔄" },
        { name: "Time Management", percentage: 85, color: "from-rose-500 to-pink-500", experience: "Advanced", level: "Advanced", emoji: "⏰" }
      ]
    }
  ];

  // Future job market stats
  const futureStats = [
    { label: "AI Integration Jobs by 2029", growth: "+312%", color: "from-green-500 to-emerald-500", icon: <TrendingUp className="w-5 h-5" /> },
    { label: "Prompt Engineering Demand", growth: "+450%", color: "from-blue-500 to-cyan-500", icon: <Sparkles className="w-5 h-5" /> },
    { label: "AI-Augmented Development", growth: "+287%", color: "from-purple-500 to-pink-500", icon: <Cpu className="w-5 h-5" /> },
    { label: "Human-AI Collaboration Roles", growth: "+198%", color: "from-orange-500 to-red-500", icon: <Users className="w-5 h-5" /> }
  ];

  // Level badge colors
  const getLevelBadge = (level) => {
    switch(level) {
      case 'Expert': return 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white';
      case 'Advanced': return 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white';
      case 'Intermediate': return 'bg-gradient-to-r from-green-500 to-emerald-500 text-white';
      case 'Learning': return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  // Get level emoji
  const getLevelEmoji = (level) => {
    switch(level) {
      case 'Expert': return '🏆';
      case 'Advanced': return '⭐';
      case 'Intermediate': return '📈';
      case 'Learning': return '📚';
      default: return '🎯';
    }
  };

  // Visual bar with emoji representation
  const VisualSkillBar = ({ percentage, emoji, skillName }) => {
    const filledBlocks = Math.floor(percentage / 10);
    const emptyBlocks = 10 - filledBlocks;
    
    return (
      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          {[...Array(filledBlocks)].map((_, i) => (
            <div
              key={`filled-${i}`}
              className="w-6 h-6 rounded-md bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center text-xs shadow-md transform hover:scale-110 transition-transform"
              title={`${skillName} proficiency`}
            >
              {emoji || '✅'}
            </div>
          ))}
          {[...Array(emptyBlocks)].map((_, i) => (
            <div
              key={`empty-${i}`}
              className="w-6 h-6 rounded-md bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs"
            >
              ◻️
            </div>
          ))}
        </div>
        <span className="text-sm font-bold text-gray-700 dark:text-gray-300 min-w-[45px]">
          {percentage}%
        </span>
      </div>
    );
  };

  // Animated progress ring component
  const ProgressRing = ({ percentage, color, size = 40 }) => {
    const radius = (size - 8) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;
    
    return (
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="3"
          className="dark:stroke-gray-700"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#grad-${percentage})`}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={animatedSkills[`ring-${percentage}`] ? offset : circumference}
          className="transition-all duration-1000 ease-out"
        />
        <defs>
          <linearGradient id={`grad-${percentage}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
    );
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-4 shadow-lg animate-pulse">
            <Rocket className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-bold">🚀 FUTURE-READY FOR 2029 & BEYOND</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Technical & AI Integration Skills
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
            Specialized in <span className="font-semibold text-purple-600 dark:text-purple-400">AI Integration</span> | 
            <span className="font-semibold text-blue-600 dark:text-blue-400"> Full Stack Development</span> | 
            <span className="font-semibold text-pink-600 dark:text-pink-400"> Future-Proof Technologies</span>
          </p>
        </div>

        {/* Future Job Market Stats - Enhanced */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {futureStats.map((stat, idx) => (
            <div
              key={idx}
              className={`bg-gradient-to-r ${stat.color} rounded-xl p-4 text-center text-white shadow-lg transform hover:scale-105 transition-all duration-300 cursor-pointer group`}
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                {stat.icon}
                <div className="text-2xl font-bold">{stat.growth}</div>
              </div>
              <div className="text-xs opacity-90 mt-1">{stat.label}</div>
              <div className="mt-2 w-full bg-white/20 rounded-full h-1">
                <div className="bg-white h-1 rounded-full w-full animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, catIdx) => (
            <div
              key={catIdx}
              className={`${category.bgColor} rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700/50 group`}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 pb-3 border-b-2 border-gray-200 dark:border-gray-700">
                <div className={`p-2 rounded-xl bg-gradient-to-r ${category.color} text-white shadow-md group-hover:scale-110 transition-transform`}>
                  {category.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <span className="text-2xl">{category.iconEmoji}</span>
                    {category.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {category.skills.length} competencies
                  </p>
                </div>
                {category.title.includes("AI") && (
                  <div className="ml-auto">
                    <span className="text-xs px-3 py-1.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full animate-pulse shadow-md flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      High Demand 2029
                    </span>
                  </div>
                )}
              </div>

              {/* Skills List - Visual Emoji Height Bars */}
              <div className="space-y-5">
                {category.skills.map((skill, skillIdx) => {
                  const skillKey = `${catIdx}-${skillIdx}`;
                  const isAnimated = animatedSkills[skillKey];
                  const isHovered = hoveredSkill === skillKey;

                  return (
                    <div
                      key={skillIdx}
                      className="relative group/skill"
                      onMouseEnter={() => setHoveredSkill(skillKey)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      {/* Skill Header */}
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{skill.emoji}</span>
                          <span className="font-semibold text-gray-800 dark:text-gray-200">
                            {skill.name}
                          </span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${getLevelBadge(skill.level)} flex items-center gap-1`}>
                            <span>{getLevelEmoji(skill.level)}</span>
                            <span>{skill.level}</span>
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {skill.experience}
                          </span>
                          <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            {skill.percentage}%
                          </span>
                        </div>
                      </div>

                      {/* Visual Emoji Height Bar - 10-block representation */}
                      <div className="relative">
                        <div className="flex gap-1.5 mb-1">
                          {[...Array(10)].map((_, i) => {
                            const isFilled = i < Math.floor(skill.percentage / 10);
                            const extraFill = skill.percentage % 10;
                            const isPartial = i === Math.floor(skill.percentage / 10) && extraFill > 0;
                            
                            // Different emojis for different fill levels
                            let displayEmoji = '◻️';
                            let bgClass = 'bg-gray-200 dark:bg-gray-700';
                            
                            if (isFilled) {
                              if (skill.percentage >= 90) {
                                displayEmoji = '💎';
                                bgClass = 'bg-gradient-to-br from-yellow-400 to-orange-500';
                              } else if (skill.percentage >= 80) {
                                displayEmoji = '🏆';
                                bgClass = 'bg-gradient-to-br from-blue-400 to-purple-500';
                              } else if (skill.percentage >= 70) {
                                displayEmoji = '⭐';
                                bgClass = 'bg-gradient-to-br from-green-400 to-emerald-500';
                              } else if (skill.percentage >= 60) {
                                displayEmoji = '📈';
                                bgClass = 'bg-gradient-to-br from-cyan-400 to-blue-500';
                              } else {
                                displayEmoji = '✅';
                                bgClass = 'bg-gradient-to-br from-gray-400 to-gray-500';
                              }
                            } else if (isPartial) {
                              displayEmoji = '🌓';
                              bgClass = 'bg-gradient-to-br from-yellow-400 to-orange-500';
                            }
                            
                            return (
                              <div
                                key={i}
                                className={`flex-1 h-12 rounded-lg flex items-center justify-center text-xl transition-all duration-300 transform ${
                                  isFilled || isPartial ? bgClass : 'bg-gray-200 dark:bg-gray-700'
                                } ${isHovered ? 'scale-y-110' : ''}`}
                                style={{
                                  transitionDelay: `${i * 30}ms`,
                                  transform: isAnimated ? 'scaleY(1)' : 'scaleY(0)',
                                  transformOrigin: 'bottom',
                                  transition: 'transform 0.3s ease-out, background 0.2s'
                                }}
                              >
                                {isAnimated && (isFilled || isPartial) && (
                                  <span className="animate-bounce-in">{displayEmoji}</span>
                                )}
                                {isAnimated && !isFilled && !isPartial && (
                                  <span className="opacity-50">◻️</span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                        
                        {/* Tooltip on hover */}
                        {isHovered && (
                          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 dark:bg-gray-800 text-white text-xs px-3 py-1.5 rounded-full shadow-lg whitespace-nowrap z-10 animate-fadeInUp">
                            <span className="flex items-center gap-2">
                              <span>{skill.emoji}</span>
                              <span className="font-semibold">{skill.name}</span>
                              <span className="text-blue-300">{skill.percentage}% Mastery</span>
                              <span className="text-green-300">{skill.experience}</span>
                            </span>
                            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
                          </div>
                        )}
                      </div>

                      {/* Progress bar alternative */}
                      <div className="mt-2 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out`}
                          style={{ width: isAnimated ? `${skill.percentage}%` : '0%' }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Category Stats */}
              <div className="mt-6 pt-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-green-500" />
                  <span>{category.skills.filter(s => s.level === 'Expert').length} Expert</span>
                  <span className="mx-1">•</span>
                  <span>{category.skills.filter(s => s.level === 'Advanced').length} Advanced</span>
                </div>
                <div className="flex items-center gap-1">
                  <Target className="w-3 h-3" />
                  <span>Avg: {Math.round(category.skills.reduce((acc, s) => acc + s.percentage, 0) / category.skills.length)}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Future Outlook Badge - Enhanced */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-col items-center gap-3 px-8 py-5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center gap-2">
              <span className="text-2xl animate-bounce">🎯</span>
              <span className="text-white font-semibold text-lg">
                "AI won't replace developers — but developers who master AI integration will lead the next decade"
              </span>
              <span className="text-2xl animate-bounce">✨</span>
            </div>
            <div className="flex items-center gap-3 text-white/80 text-sm">
              <span className="flex items-center gap-1"><Cpu className="w-3 h-3" /> AI Integration Architect</span>
              <span className="w-1 h-1 bg-white/50 rounded-full"></span>
              <span className="flex items-center gap-1"><Brain className="w-3 h-3" /> LLM Application Developer</span>
              <span className="w-1 h-1 bg-white/50 rounded-full"></span>
              <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> AI Workflow Engineer</span>
            </div>
          </div>
        </div>

        {/* Skill Mastery Summary */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 rounded-full shadow-md">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-xs">💎</div>
            <span className="text-sm text-gray-700 dark:text-gray-300">90-100% Mastery</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 rounded-full shadow-md">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-xs">🏆</div>
            <span className="text-sm text-gray-700 dark:text-gray-300">80-89% Advanced</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 rounded-full shadow-md">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-xs">⭐</div>
            <span className="text-sm text-gray-700 dark:text-gray-300">70-79% Proficient</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 rounded-full shadow-md">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-xs">📈</div>
            <span className="text-sm text-gray-700 dark:text-gray-300">60-69% Intermediate</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 rounded-full shadow-md">
            <div className="w-6 h-6 rounded-md bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-xs">🌓</div>
            <span className="text-sm text-gray-700 dark:text-gray-300">Partial / Learning</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounceIn {
          0% { transform: scale(0); opacity: 0; }
          60% { transform: scale(1.2); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translate(-50%, 10px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
        .animate-bounce-in {
          animation: bounceIn 0.3s ease-out;
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.2s ease-out;
        }
      `}</style>
    </section>
  );
};

export default SkillsSection;