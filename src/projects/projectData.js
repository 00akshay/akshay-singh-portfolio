export const projectFilters = [
  "All",
  "Completed",
  "In Progress",
  "AI Integration",
  "Automation",
];

export const projects = [
  {
    id: "gstflow",
    title: "GSTFlow Invoice Management System",
    shortTitle: "GSTFlow",
    description:
      "A complete GST invoice management system designed for business workflows, combining a responsive frontend with a REST-driven backend and persistent SQL data models.",
    status: "Completed",
    category: "Business Web App",
    focus: ["Completed", "Automation"],
    problem:
      "Businesses need a clean way to generate invoices, calculate GST accurately, and manage client records without manual spreadsheet work.",
    features: [
      "Invoice creation with automated GST calculations",
      "PDF generation for download and sharing",
      "Client management and reusable billing details",
      "Backend API architecture with SQL-backed records",
    ],
    techStack: ["React JS", ".NET Core", "SQL Server", "REST API"],
    highlight: "Built for real business operations and repeatable invoice workflows.",
    availability: "Deployment is private, with walkthroughs available on request.",
    repoUrl: "",
    liveUrl: "",
  },
  {
    id: "json-converter",
    title: "JSON Converter System",
    shortTitle: "JSON Converter",
    description:
      "An AI-oriented structured data conversion workflow that transforms content into organized JSON outputs with category-aware processing and a faster UI loop.",
    status: "Completed",
    category: "AI Integration",
    focus: ["Completed", "AI Integration"],
    problem:
      "Structured content generation becomes slow when teams rely on manual formatting instead of an automated transformation pipeline.",
    features: [
      "Fast content-to-JSON conversion pipeline",
      "Category-based transformation rules",
      "Dynamic interface for content processing",
      "Performance-focused workflow for repeat use",
    ],
    techStack: ["React JS", "JavaScript", "JSON Systems", "Automation"],
    highlight: "A strong example of combining UI ergonomics with workflow automation.",
    availability: "Built as a real utility system for structured content generation.",
    repoUrl: "",
    liveUrl: "",
  },
  {
    id: "screen-recorder",
    title: "Python Screen Recorder",
    shortTitle: "Screen Recorder",
    description:
      "A desktop-oriented screen recorder built with a modular architecture, focused on flexible region capture, audio support, and a snipping-tool-style recording workflow.",
    status: "In Progress",
    category: "Desktop Utility",
    focus: ["In Progress", "Automation"],
    problem:
      "Most lightweight screen capture tools lack a focused workflow for selecting regions quickly while keeping the codebase extensible.",
    features: [
      "Custom region selection workflow",
      "Audio recording support",
      "Snipping-tool-style interaction model",
      "Modular structure for future enhancements",
    ],
    techStack: ["Python", "Desktop UI", "Audio Integration", "Modular Design"],
    highlight: "Shows hands-on product building outside web-only projects.",
    availability: "Currently under active iteration.",
    repoUrl: "",
    liveUrl: "",
  },
];

export const futureProjects = [
  "AI SaaS App",
  "AI Resume Builder",
  "AI Invoice Generator",
  "AI Business Dashboard",
];
