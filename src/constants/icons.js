import {
  FaBolt,
  FaCode,
  FaCss3Alt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaJs,
  FaPenNib,
  FaRobot,
  FaSearch,
} from "react-icons/fa";
import {
  SiCplusplus,
  SiFigma,
  SiGit,
  SiGraphql,
  SiMysql,
  SiNextdotjs,
  SiPhp,
  SiPython,
  SiReact,
  SiSitecore,
  SiTailwindcss,
  SiWordpress,
} from "react-icons/si";

// Logos for each skill / tool label used in data.jsx.
// Add a label here to give a new skill its logo(s).
const skillIcons = {
  "React / Next.js": [SiReact, SiNextdotjs],
  "Tailwind CSS": [SiTailwindcss],
  "HTML / CSS / JS": [FaHtml5, FaCss3Alt, FaJs],
  Sitecore: [SiSitecore],
  WordPress: [SiWordpress],
  "PHP / MySQL": [SiPhp, SiMysql],
  "REST & GraphQL APIs": [SiGraphql],
  Figma: [SiFigma],
  "Adobe Illustrator": [FaPenNib],
  Git: [SiGit],
  "Git & GitHub": [SiGit, FaGithub],
  "VS Code": [FaCode],
  "C++": [SiCplusplus],
  Python: [SiPython],
  Java: [FaJava],
  "SEO Basics": [FaSearch],
  "Performance Optimization": [FaBolt],
  ChatGPT: [FaRobot],
};

export function getSkillIcons(label) {
  return skillIcons[label] ?? [];
}

// Logos shown in the scrolling strip under the hero.
export const marqueeItems = [
  { label: "React", icon: SiReact },
  { label: "Next.js", icon: SiNextdotjs },
  { label: "Tailwind CSS", icon: SiTailwindcss },
  { label: "JavaScript", icon: FaJs },
  { label: "HTML", icon: FaHtml5 },
  { label: "CSS", icon: FaCss3Alt },
  { label: "Sitecore", icon: SiSitecore },
  { label: "WordPress", icon: SiWordpress },
  { label: "PHP", icon: SiPhp },
  { label: "MySQL", icon: SiMysql },
  { label: "GraphQL", icon: SiGraphql },
  { label: "Python", icon: SiPython },
  { label: "Java", icon: FaJava },
  { label: "C++", icon: SiCplusplus },
  { label: "Git", icon: SiGit },
  { label: "GitHub", icon: FaGithub },
  { label: "Figma", icon: SiFigma },
];
