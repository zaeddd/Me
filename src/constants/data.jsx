import { FaGithub, FaLinkedin, FaFacebook, FaYoutube } from "react-icons/fa";

export const personalInfo = {
  name: "Zaedrick Alvarico",
  role: "Web Developer",
  bio: "Hi, I’m Zaedrick, a Web Developer actively looking for opportunities. I specialize in building fast, responsive React applications and also have a strong interest in UI/UX design. I focus on creating clean, functional, and user-friendly digital experiences.",
  email: "zaedrickalvarico@gmail.com",
  location: "Philippines",
  timeZone: "Asia/Manila",
};

// export const projects = [1, 2, 3, 4, 5, 6];

export const projects = [
  {
    title: "Portfolio Website",
    tech: "React, Tailwind CSS, Framer Motion",
    desc: "Personal portfolio showcasing projects, skills, and Goals.",
    github: "https://github.com/zaeddd/Me",
  },
  {
    title: "E-Commerce Shop System",
    tech: "PHP, HTML, JavaScript",
    desc: "A full-stack thesis project featuring an e-commerce website with a customer-facing shop and an admin dashboard for product and order management.",
    github: "https://github.com/zaeddd/MQ",
  },
  {
    title: "WordPress Shop Pages",
    tech: "WordPress, UI Design",
    desc: "Created and edited shop pages and product layouts for small business websites.",
    github: "#",
  },
  {
    title: "Movie List",
    tech: "React, TMDB API, CSS",
    desc: "A responsive movie listing app that fetches and displays top movies using The Movie Database (TMDB) API with a clean and modern UI.",
    github: "https://github.com/zaeddd/react-movie",
  },
  {
    title: "Landing Page UI",
    tech: "React, Tailwind CSS",
    desc: "Responsive landing page focused on clean UI and conversion design.",
    github: "https://github.com/zaeddd/Landing-Page",
  },
  {
    title: "Barangay Management System",
    tech: "C++",
    desc: "Designed and implemented a barangay management program with a user interface to request and manage official forms, improving efficiency and organization.",
    github: "https://github.com/zaeddd/Brgy-management-system-using-C",
  },
  {
    title: "SiteKit",
    tech: "HTML, CSS, JavaScript",
    desc: "SiteKit is a lightweight CMS quick-reference page for brand colors, QA filters, site tools, REST templates, SmartLinks, banner generation, and slab image utilities.",
    github: "https://sitekit-tau.vercel.app/",
  },
];

export const socialLinks = [
  {
    name: "GitHub",
    icon: FaGithub,
    link: "https://github.com/zaeddd",
    color: "hover:text-white",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    link: "https://www.linkedin.com/in/zaedrick-alvarico-9085ba347/",
    color: "hover:text-blue-400",
  },
  {
    name: "Facebook",
    icon: FaFacebook,
    link: "https://www.facebook.com/zaedrick.alvarico",
    color: "hover:text-sky-400",
  },
  // {
  //   name: "YouTube",
  //   icon: FaYoutube,
  //   link: "#",
  //   color: "hover:text-red-400",
  // },
];

export const experiences = [
  {
    title: "WordPress Developer",
    company: "Sert Technology, Inc. (Intern)",
    period: "2025",
    desc: "Managing and updating WordPress-based websites, including adding and editing pages for online shops. Also creating graphic designs for products and items for sale to enhance visual appeal and user engagement.",
    color: "violet",
  },
  {
    title: "JR CMS Developer",
    company: "Entain",
    period: "2026",
    desc: " ",
    color: "cyan",
  },
  // {
  //   title: "",
  //   company: "",
  //   period: "",
  //   desc: "",
  //   color: "pink",
  // },
];

export const tools = [
  "Figma – UI/UX Design",
  "Adobe Illustrator – Graphic Design",
  "VS Code – Code Editor",
  "Git & GitHub – Version Control",
  "Sitecore – CMS",
  // "Docker – Containerization",
  "ChatGPT – Productivity",
];

export const goals = [
  "Secure a role as a Frontend or Web Developer",
  "Improve and master React and modern frontend tools",
  "Strengthen UI/UX design skills through real projects",
  "Build production-ready applications for real users",
];

export const achievements = [
  {
    title: "Web Projects Built",
    value: "2",
    desc: "Built responsive web projects using React, focusing on clean UI and smooth user experience.",
    color: "yellow",
  },
  {
    title: "WordPress Pages Managed",
    value: "5+",
    desc: "Created and updated shop pages and content using WordPress for small business websites.",
    color: "cyan",
  },
  {
    title: "UI/UX Practice",
    value: "Ongoing",
    desc: "Continuously improving UI/UX design skills through personal projects and redesign studies.",
    color: "pink",
  },
  {
    title: "Design Assets Created",
    value: "20+",
    desc: "Designed product graphics and visual assets for web and shop listings.",
    color: "violet",
  },
];

export const skills = [
  {
    category: "Frontend",
    skills: [
      "React / Next.js",
      "Tailwind CSS",
      // "Framer Motion",
      "HTML / CSS / JS",
    ],
  },
  {
    category: "CMS",
    skills: ["Sitecore", "WordPress"],
  },
  {
    category: "Backend",
    skills: ["PHP / MySQL", "REST & GraphQL APIs"],
  },
  {
    category: "Design & Tools",
    skills: ["Figma", "Adobe Illustrator", "Git", "VS Code"],
  },
  {
    category: "Other",
    skills: ["C++", "Python", "Java", "SEO Basics", "Performance Optimization"],
  },
];

export const certificates = [
  "C++ Essentials 1: Intro to Programming for Beginners",
  "CompTIA IT Fundamentals+ (ITF+) Certification",
  "Microsoft Certified: Azure Fundamentals (AZ-900)",
  "Figma Essentials: UI/UX Design for Beginners",
  "Figma Advanced: UI/UX Design for Professionals",
];
