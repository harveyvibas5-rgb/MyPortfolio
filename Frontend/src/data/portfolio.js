const R2_URL = (import.meta.env.VITE_R2_PUBLIC_URL || "").replace(/\/+$/, "");

// ==========================================
// PROFILE INFORMATION
// ==========================================

export const profile = {
  name: "Harvey Vibas",
  role: "Full-stack web developer",
  location: "Philippines",

  email: "harveyvibas33@gmail.com",
  github: "https://github.com/harveyvibas5-rgb",
  linkedin: "https://www.linkedin.com/in/harvey-vibas-b063b7383/",
  resume: `${R2_URL}/Resume/Harvey-Vibas-Resume.pdf`,

  available: true,

  bio: "I'm Harvey Vibas, a 22-year-old fourth-year BSIT student from the Philippines and an aspiring full-stack web developer. I'm passionate about building responsive, user-friendly web applications, exploring new technologies, and continuously improving my skills to solve real-world problems.",
};

// ==========================================
// FEATURED PROJECTS
// ==========================================

export const projects = [
  {
    id: "cropee",
    title: "Cropee Marketplace",
    type: "Capstone project",

    description:
      "An agricultural e-commerce platform connecting local farmers and consumers, featuring dedicated buyer, seller, and administrator interfaces.",

    tech: [
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Vite",
      "Node.js",
      "Express.js",
      "Azure SQL",
      "Socket.IO",
      "JWT",
      "bcrypt",
      "Cloudflare R2",
      "Google OAuth",
      "Facebook Graph API",
      "Resend",
      "GetOTP",
      "OpenStreetMap",
      "Nominatim",
      "REST API",
      "Render",
    ],

    url: "https://cropee.garden",
    domain: "cropee.garden",

    featured: true,

    images: [
      {
        src: `${R2_URL}/Cropee/HomePage.png`,
        label: "Buyer Marketplace",
      },
      {
        src: `${R2_URL}/Cropee/Buyer%20Dashboard.png`,
        label: "Buyer Dashboard",
      },
      {
        src: `${R2_URL}/Cropee/AdminDashboard.png`,
        label: "Admin Dashboard",
      },
      {
        src: `${R2_URL}/Cropee/SellerDashboard.png`,
        label: "Seller Dashboard",
      },
    ],
  },
];

// ==========================================
// CATEGORIZED TECHNICAL SKILLS
// ==========================================

export const skillCategories = [
  {
    id: "frontend",
    title: "Frontend Development",
    technologies: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend Development",
    technologies: ["Node.js", "Express.js", "REST API", "Socket.IO"],
  },
  {
    id: "database",
    title: "Database Management",
    technologies: ["SQL Server", "Azure SQL"],
  },
  {
    id: "cloud",
    title: "Cloud & Deployment",
    technologies: ["Azure", "Cloudflare", "Render", "Vercel"],
  },
  {
    id: "tools",
    title: "Development Tools",
    technologies: ["GitHub", "VS Code", "npm"],
  },
];

// Compatibility with existing components
export const skills = [
  ...new Set(skillCategories.flatMap((category) => category.technologies)),
];
