export interface ProjectData {
  title: string;
  description: string;
  techTags: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface PortfolioContent {
  hero: {
    name: string;
    title: string;
    tagline: string;
    resumePath: string;
  };
  about: {
    bio: string;
    education: {
      degree: string;
      university: string;
      cgpa: string;
      year: string;
    };
  };
  skills: string[];
  projects: ProjectData[];
  contact: {
    email: string;
    phone: string;
    github: string;
    linkedin: string;
  };
  meta: {
    copyright: string;
  };
  navLinks: { label: string; href: string }[];
}

export const portfolio = {
  hero: {
    name: "Gaurav Yadav",
    title: "Full-Stack Developer",
    tagline: "I build fast, clean web apps with the MERN stack",
    resumePath: "/resume.pdf",
  },
  about: {
    bio: "I'm a Full-Stack Developer from Pune, Maharashtra, passionate about turning ideas into real, working products — from database design to pixel-perfect UIs. I focus on performance, maintainability, and seamless deployments.",
    education: {
      degree: "Bachelor of Business Administration - Computer Application",
      university: "Savitribai Phule University Pune",
      cgpa: "8.31",
      year: "2024",
    },
  },
  skills: [
    "JavaScript (ES6+)",
    "Python",
    "React.js",
    "Node.js",
    "Express.js",
    "Next.js",
    "PostgreSQL",
    "MongoDB",
    "REST APIs",
    "JWT Auth",
    "Redux / Context API",
    "Git & GitHub",
    "Tailwind CSS",
    "Vercel / Render",
  ],
  projects: [
    {
      title: "Contact Management System",
      description:
        "Production-ready full-stack MERN application handling contact management for multiple concurrent users. Features RESTful APIs with 5 endpoints, real-time search via MongoDB aggregation (70% faster), component-based React UI (40% less code redundancy), and CI/CD pipeline on Vercel & Render.",
      techTags: ["React", "Express", "MongoDB", "Vercel", "REST API"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "MERN E-Commerce Platform",
      description:
        "Full shopping platform with product listing, cart, checkout, and structured MongoDB collections. Implements JWT authentication, bcrypt password encryption, and full CRUD operations with a responsive, optimized UI.",
      techTags: ["React", "Node.js", "Tailwind CSS", "JWT", "MongoDB"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Secure User Authentication System",
      description:
        "Login & registration system for a Finance & Accounting backend using Node.js, Express.js, and MongoDB. Features bcrypt password encryption, token-based JWT auth, and responsive UI tested via mock API requests.",
      techTags: ["Node.js", "Express", "MongoDB", "Bootstrap", "JWT"],
      liveUrl: "#",
      githubUrl: "#",
    },
  ],
  contact: {
    email: "ygy0107@gmail.com",
    phone: "+91 7709938089",
    github: "https://github.com/gauravyadav",
    linkedin: "https://www.linkedin.com/in/gaurav-yadav-93bb31313/",
  },
  meta: {
    copyright: `© ${new Date().getFullYear()} Gaurav Yadav`,
  },
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Tech Stack", href: "#tech-stack" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
} satisfies PortfolioContent;
