import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt, FaGithub, FaNodeJs, FaPython } from "react-icons/fa";
import { SiTypescript, SiNextdotjs, SiTailwindcss, SiRedux, SiPostgresql } from "react-icons/si";
import { DiResponsive } from "react-icons/di";
import { Skill, Job } from "./types";


export const Skills: Skill[] = [
  { name: "HTML5", icon: <FaHtml5 color="#E34F26" size={90} /> },
  { name: "CSS3", icon: <FaCss3Alt color="#0065f4" size={90} /> },
  { name: "JavaScript", icon: <FaJs color="#F7DF1E" size={90} /> },
  { name: "TypeScript", icon: <SiTypescript color="#3178C6" size={90} /> },
  { name: "React.js", icon: <FaReact color="#61DAFB" size={90} /> },
  { name: "Redux", icon: <SiRedux color="#764ABC" size={90} /> },
  { name: "Next.js", icon: <SiNextdotjs size={90} /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss color="#38BDF8" size={90} /> },
  { name: "Responsive", icon: <DiResponsive color="#38BDF8" size={90} /> },
  { name: "Git", icon: <FaGitAlt color="#F05032" size={90} /> },
  { name: "GitHub", icon: <FaGithub size={90} /> },
  { name: "Python", icon: <FaPython color="#4B8BBE" size={90} /> },
  { name: "Node.js", icon: <FaNodeJs color="#339933" size={90} /> },
  { name: "PostgreSQL", icon: <SiPostgresql color="#336791" size={90} /> },
];


export const Experinces : Job[] = [
  {
    title: "Software Engineer / Instructor",
    company: "iSchool",
    date: "Aug 2024 - Present",
    description: "Developed interactive educational web applications using React and TypeScript to enhance student learning. Mentored students in Python, C++, and JavaScript through project-based teaching.",
  },
  {
    title: "Embedded Software Engineer",
    company: "Robotics Corner",
    date: "Jun 2023 - Aug 2024",
    description: "Built embedded C++ systems. Collaborated on robotics interfaces and system optimization.",
  },
  
];
