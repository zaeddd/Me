import { FaGithub, FaLinkedin, FaFacebook, FaYoutube } from "react-icons/fa";

export const personalInfo = {
  name: "Zaedrick Alvarico",
  role: "CMS Developer | Frontend Developer",
  bio: "I'm a CMS Developer at Entain with experience in website content management, frontend development, and digital experiences. I work with Sitecore to maintain and update website content, implement frontend changes, and ensure pages meet design and quality standards.",
  email: "zaedrickalvarico@gmail.com",
  location: "Philippines",
  timeZone: "Asia/Manila",
};

// export const projects = [1, 2, 3, 4, 5, 6];

export const projects = [
  {
    title: "SiteKit",
    tech: "HTML, CSS, JavaScript",
    desc: "A CMS quick-reference toolkit developed to organize frequently used development resources, templates, SmartLinks, brand colors, and other workflow utilities.",
    github: "https://sitekit-tau.vercel.app/",
  },
  {
    title: "Portfolio Website",
    tech: "React, Tailwind CSS, Framer Motion",
    desc: "A personal portfolio showcasing web development projects, technical skills, and design interests.",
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
    period: "2026 – Present",
    desc: "Working with Sitecore CMS to manage, maintain, and update website content across digital platforms.\n Edit and maintain website content, HTML, and CSS within the CMS.\n Implement frontend changes and updates to improve user experience and site functionality.\n Collaborate with design and development teams to ensure content aligns with brand guidelines and project requirements.\n Conduct quality assurance checks to ensure content accuracy, functionality, and responsiveness across devices.\n Troubleshoot and resolve frontend issues related to website content, layout, and performance.\n Utilize internal development resources and productivity tools to streamline workflow and enhance efficiency.\n Explore AI-assisted tools and automation to simplify repetitive development tasks.",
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
  "Deepen my expertise in Sitecore and enterprise CMS platforms",
  "Improve my frontend development skills with modern JavaScript frameworks",
  "Learn more about CMS architecture, integrations, and content workflows",
  "Develop tools and automation that improve development productivity",
  "Strengthen my UI/UX design skills and understanding of user experience",
  "Build scalable, maintainable, and user-friendly digital experiences",
];

export const achievements = [
  {
    title: "",
    value: "Personal & Academic Projects",
    desc: "Built responsive web projects using React, focusing on clean UI and smooth user experience.",
  },
  {
    title: "",
    value: "WordPress Development Experience",
    desc: "Created and updated shop pages and content using WordPress for small business websites.",
  },
  {
    title: "",
    value: "Continuous UI/UX Learning",
    desc: "Continuously improving UI/UX design skills through personal projects and redesign studies.",
    color: "pink",
  },
  {
    title: "",
    value: "20+ Design Assets Created",
    desc: "Designed product graphics and visual assets for web and shop listings.",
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
    skills: ["Sitecore", "WordPress", "Content Management", "Content Editing"],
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
