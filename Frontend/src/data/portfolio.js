const R2_URL = import.meta.env.VITE_R2_PUBLIC_URL;
export const profile = {
  name: "Harvey", // Replace with your name
  role: "Full-stack web developer",
  location: "Philippines",
  email: "", // Add your real email
  github: "", // Add your profile URL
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
      "An online marketplace connecting local farmers and consumers.",
    tech: ["React", "Node.js", "Azure SQL"],
    url: "https://cropee.garden",
    preview: "cropee",
    image: "",
  },
  {
    id: "analytics",
    title: "Analytics Dashboard",
    type: "Project concept",
    description: "A modern dashboard for meaningful data visualization.",
    tech: ["React", "Tailwind CSS", "Chart.js"],
    url: "",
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
