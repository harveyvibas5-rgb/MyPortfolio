const R2_URL = (import.meta.env.VITE_R2_PUBLIC_URL || "").replace(/\/+$/, "");

export const profile = {
  name: "Harvey",
  role: "Full-stack web developer",
  location: "Philippines",
  email: "",
  github: "",
  linkedin: "",
  available: true,
  bio: "I’m a developer passionate about building functional and visually refined web applications, solving real-world problems, and continuously improving my craft.",
};

export const projects = [
  {
    id: "cropee",
    title: "Cropee Marketplace",
    type: "Capstone project",

    description:
      "An agricultural e-commerce platform connecting local farmers and consumers, featuring dedicated buyer, seller, and administrator interfaces.",

    tech: [
      "React",
      "Node.js",
      "Express.js",
      "Azure SQL",
      "Tailwind CSS",
      "Cloudflare R2",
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
        src: `${R2_URL}/Cropee/SellerDashboard.png`,
        label: "Seller Dashboard",
      },
      {
        src: `${R2_URL}/Cropee/AdminDashboard.png`,
        label: "Admin Dashboard",
      },
    ],
  },

  {
    id: "analytics",
    title: "Analytics Dashboard",
    type: "Project concept",
    description: "A modern dashboard for meaningful data visualization.",
    tech: ["React", "Tailwind CSS", "Chart.js"],
    url: "",
    featured: false,
    preview: "analytics",
    image: "",
  },
];

export const skills = [
  "JavaScript",
  "React.js",
  "Node.js",
  "Tailwind CSS",
  "Git",
  "GitHub",
  "SQL Server",
  "Azure",
];
