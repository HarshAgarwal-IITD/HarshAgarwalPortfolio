// Types for portfolio data
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  achievements: string[];
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 0-100
  category: "frontend" | "backend" | "tools" | "other";
}

export interface PortfolioData {
  projects: Project[];
  experience: Experience[];
  skills: Skill[];
}

// Default data for the portfolio
const defaultData: PortfolioData = {
  projects: [
    {
      id: "1",
      title: "SolStream - Crypto Monitor",
      description: "Real-time token discovery engine for Solana ecosystem aggregating data from Jupiter and CoinGecko with WebSocket updates.",
      image: "/solstream.png",
      techStack: ["Next.js", "Node.js", "Redis", "WebSocket", "Tailwind"],
      liveUrl: "http://solstream.giize.com",
      githubUrl: "https://github.com/HarshAgarwal-IITD/UnifiedCryptoMonitor",
      featured: true,
    },
    {
      id: "2",
      title: "OCS Recruitment Portal",
      description: "Monorepo recruitment platform for students, recruiters, and admins with separate frontend/backend services.",
      image: "/ocs_portal.png",
      techStack: ["React", "Node.js", "PostgreSQL", "Docker", "Prisma"],
      liveUrl: "http://13.60.203.182/",
      githubUrl: "https://github.com/HarshAgarwal-IITD/ocs-portal",
      featured: true,
    },
    {
      id: "3",
      title: "MES Website",
      description: "Official website for Mechanical Engineering Society IITD, ensuring responsiveness and interactive user experience.",
      image: "/mes_website.png",
      techStack: ["React", "Bootstrap", "Framer Motion"],
      liveUrl: "https://mes.iitd.ac.in/",
      featured: true,
    },
    {
      id: "4",
      title: "Advanced Chat Application",
      description: "Full-featured chat application with real-time messaging capabilities.",
      image: "/chat_app.png",
      techStack: ["React", "TypeScript", "Node.js", "Socket.io"],
      githubUrl: "https://github.com/HarshAgarwal-IITD/chatApp-Adv-FE",
      featured: false,
    },
    {
      id: "5",
      title: "Paytm Clone",
      description: "Digital wallet and payment mock application demonstrating financial transaction flows.",
      image: "/paytm_clone.png",
      techStack: ["React", "Node.js", "Express", "Database"],
      githubUrl: "https://github.com/HarshAgarwal-IITD/paytm",
      featured: false,
    },
  ],
  experience: [
    {
      id: "1",
      company: "Mechanical Engineering Society IITD.",
      role: "Technical Executive",
      period: "2024 - 2025",
      description: "Developed the MES website ensuring a responsive and interactive user experience.",
      achievements: [
        "Developed the MES website with React and Bootstrap achieving a fully responsive and smooth cross-device experience",
        "Enhanced user engagement by integrating Motion to create interactive and visually appealing animations throughout the site",
        "Worked with the development team using Git and GitHub, gaining experience in version control and collaborative workflow",
      ],
    },
    {
      id: "2",
      company: "AquaSafe Pvt.Ltd, New Delhi",
      role: "Analytics & Full Stack Developer Intern",
      period: "May, 2024 - July, 2024",
      description: "Developed a RO rental management platform using Express, React.js, and PostgreSQL for data storage and management.",
      achievements: [
        "Managed API polling where the RO unit’s chip makes calls every 30 minutes to update & manage rental and expiry statuses",
        "Designed a PostgreSQL schema with optimized Prisma ORM queries for efficient subscription & service management",
        "Integrated Razorpay for renewal payments and also used AJAX for real-time user interactions and dynamic task handling",
      ],
    },
    {
      id: "3",
      company: "Leverage Growth, Kolkata | AshwiniBajajClasses",
      role: "Software Development Intern",
      period: "May, 2025 - July, 2025",
      description: "Developed a Result Analysis system for CFA and FRM exams using Tesseract for accurate image-based data extraction.",
      achievements: [
        "Worked with NextJS (frontend) and NestJS (backend) featuring data management using PostgreSQL and Prisma ORM",
        "Used Redis caching to significantly reduce data retrieval time and improve overall application scalability and responsiveness",
        "Utilized Puppeteer to generate PDFs from HTML on the backend and enabled seamless delivery through API endpoints",
        "Implemented email functionality with Brevo to automatically send generated PDFs and important result updates to users",
      ],
    },
  ],
  skills: [
    { id: "1", name: "React", level: 95, category: "frontend" },
    { id: "2", name: "TypeScript", level: 90, category: "frontend" },
    { id: "3", name: "Next.js", level: 88, category: "frontend" },
    { id: "4", name: "Tailwind CSS", level: 92, category: "frontend" },
    { id: "5", name: "Node.js", level: 88, category: "backend" },
    { id: "6", name: "Python", level: 66, category: "backend" },
    { id: "7", name: "PostgreSQL", level: 85, category: "backend" },
    { id: "8", name: "MongoDB", level: 82, category: "backend" },
    { id: "9", name: "Docker", level: 78, category: "tools" },
    { id: "10", name: "Git", level: 92, category: "tools" },
    { id: "11", name: "AWS", level: 75, category: "tools" },
    { id:"13", name:"NestJS", level: 88, category: "backend"},
    { id:"14", name:"Express", level: 88, category: "backend"},
    { id:"15", name:"Prisma", level: 88, category: "backend"},
    { id:"16", name:"Redis", level: 88, category: "backend"},
  
  ]
}

// LocalStorage key
// const STORAGE_KEY = "portfolio_data";

// Get data from localStorage or use defaults
export function getPortfolioData(): PortfolioData {
    return defaultData;
}

// Save data to localStorage
// export function savePortfolioData(data: PortfolioData): void {
//   localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
// }

// Individual data getters
export function getProjects(): Project[] {
  return getPortfolioData().projects;
}

export function getExperience(): Experience[] {
  return getPortfolioData().experience;
}

export function getSkills(): Skill[] {
  return getPortfolioData().skills;
}

// Individual data setters
export function saveProjects(projects: Project[]): void {
  const data = getPortfolioData();
  data.projects = projects;
  // savePortfolioData(data);
}

export function saveExperience(experience: Experience[]): void {
  const data = getPortfolioData();
  data.experience = experience;
  // savePortfolioData(data);
}

export function saveSkills(skills: Skill[]): void {
  const data = getPortfolioData();
  data.skills = skills;
  // savePortfolioData(data);
}

// Generate unique ID
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
