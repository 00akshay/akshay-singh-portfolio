const githubUrl = import.meta.env.VITE_GITHUB_URL || "";
const linkedinUrl = import.meta.env.VITE_LINKEDIN_URL || "";
const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "";
const resumeUrl = import.meta.env.VITE_RESUME_URL || "/akshay-singh-resume.html";
const contactApiUrl = import.meta.env.VITE_CONTACT_API_URL || "";

export const siteConfig = {
  githubUrl,
  linkedinUrl,
  contactEmail,
  resumeUrl,
  contactApiUrl,
};

export const personalInfo = {
  name: "Akshay Singh",
  role: "Full Stack Developer | AI Integration Developer",
  location: "India",
  education: "Bachelor of Technology (B.TECH)",
  experienceLevel: "Real Project Based Developer",
  summary:
    "I build scalable web applications and integrate AI into real-world business systems.",
  longSummary:
    "Full Stack Developer with experience building real-world applications using React, .NET, SQL Server, Node.js, and AI integration. Focused on scalable business products, automation tools, and modern software delivery.",
  objective:
    "Open to freelance projects, product collaborations, and full-time roles where clean engineering and AI-enabled thinking both matter.",
  statCards: [
    { label: "Core Stack", value: "React, .NET, SQL" },
    { label: "Focus", value: "Business Apps + AI" },
    { label: "Work Style", value: "Client Ready Delivery" },
  ],
};

export const aboutPoints = [
  {
    title: "Development Foundation",
    description:
      "Built from a B.TECH background into a practical, project-driven full stack path focused on shipping useful products.",
  },
  {
    title: "AI Learning Mindset",
    description:
      "Actively exploring AI integration patterns that improve workflows, automation, structured content systems, and business productivity.",
  },
  {
    title: "Career Direction",
    description:
      "Growing toward an AI-powered software engineering role that combines backend systems, great UI, and automation-first thinking.",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      { name: "React JS", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "HTML", level: 92 },
      { name: "CSS", level: 86 },
      { name: "Tailwind CSS", level: 85 },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: ".NET Core", level: 84 },
      { name: "ASP.NET Core", level: 80 },
      { name: "REST API", level: 88 },
      { name: "Node.js", level: 78 },
    ],
  },
  {
    title: "Database",
    items: [
      { name: "SQL Server", level: 84 },
      { name: "MongoDB", level: 76 },
    ],
  },
  {
    title: "AI & Modern Tech",
    items: [
      { name: "OpenAI API", level: 74 },
      { name: "Azure OpenAI", level: 68 },
      { name: "AI Integration", level: 82 },
      { name: "Automation", level: 80 },
      { name: "JSON Systems", level: 86 },
      { name: "API Integration", level: 84 },
    ],
  },
];

export const experienceItems = [
  {
    title: "Personal Projects",
    description:
      "Designed and delivered self-driven projects covering UI, backend logic, data persistence, and user-focused workflows.",
    bullets: [
      "Built systems that solve workflow and productivity problems.",
      "Handled architecture, implementation, and iteration end to end.",
    ],
  },
  {
    title: "Freelance-Style Delivery",
    description:
      "Shaped projects with a client mindset by focusing on clarity, maintainability, and business usefulness.",
    bullets: [
      "Built software with production needs in mind rather than tutorial-only patterns.",
      "Balanced polished interfaces with backend reliability.",
    ],
  },
  {
    title: "AI Integration Experience",
    description:
      "Explored and implemented AI-capable application structures, structured content conversion, and automation-ready flows.",
    bullets: [
      "Integrated AI-oriented architecture into project planning and workflows.",
      "Focused on practical AI features that support business tasks.",
    ],
  },
  {
    title: "Continuous Learning",
    description:
      "Improving through real builds, experimentation, and modern engineering practices across full stack systems.",
    bullets: [
      "Expanding depth in backend systems and applied AI integration.",
      "Staying focused on tools that improve developer and business outcomes.",
    ],
  },
];

export const services = [
  {
    title: "Full Stack Web Development",
    description:
      "Business websites and application platforms built with modern frontend and backend technologies.",
    deliverables: "Responsive UI, secure APIs, database-backed workflows.",
  },
  {
    title: "API Development",
    description:
      "Clean REST API design for web apps, dashboards, and integration-heavy systems.",
    deliverables: "Resource design, validation, business logic, integration support.",
  },
  {
    title: "AI Integration",
    description:
      "Practical AI features that fit real workflows instead of novelty-only experiences.",
    deliverables: "OpenAI-ready architecture, automation flows, structured AI outputs.",
  },
  {
    title: "Dashboard Development",
    description:
      "Data-driven dashboards for operations, client workflows, and business visibility.",
    deliverables: "Visual reporting, management panels, filters, exports.",
  },
  {
    title: "Business Applications",
    description:
      "Custom internal tools built for speed, reliability, and easier day-to-day operations.",
    deliverables: "Workflow design, role-based modules, admin experiences.",
  },
  {
    title: "Automation Tools",
    description:
      "Productivity-oriented utilities that remove repetitive manual work and improve consistency.",
    deliverables: "JSON pipelines, content workflows, task automation.",
  },
];

export const socialLinks = [
  { label: "GitHub", href: githubUrl, short: "GH" },
  { label: "LinkedIn", href: linkedinUrl, short: "LI" },
  { label: "Email", href: contactEmail ? `mailto:${contactEmail}` : "", short: "EM" },
];

export const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "AI Assistant", href: "#assistant" },
  { label: "Contact", href: "#contact" },
];
