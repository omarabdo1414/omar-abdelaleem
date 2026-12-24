import type { Job } from "./types";

export const skillGroups = [
  {
    label: "Frontend",
    skills: ["JavaScript", "TypeScript", "React", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Responsive design"],
  },
  {
    label: "State and forms",
    skills: ["Redux Toolkit", "Zustand", "Formik"],
  },
  {
    label: "Backend and tools",
    skills: ["Node.js", "PostgreSQL", "Prisma", "Strapi", "Python", "Git", "GitHub"],
  },
];

export const experiences: Job[] = [
  {
    title: "Coding Instructor",
    company: "iSchool",
    location: "Cairo, Egypt",
    date: "Aug 2024 – Present",
    highlights: [
      "Teach JavaScript to 100+ students, from the fundamentals up to closures, the event loop, Promises, async/await and prototypes, mostly through live coding and hands-on exercises.",
      "Build interactive web apps for class so students can learn from real, working code.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Robotics Corner",
    location: "Cairo, Egypt",
    date: "Jun 2023 – Aug 2024",
    highlights: [
      "Improved the performance of embedded C++ systems by 20% through profiling and smarter resource management.",
      "Worked with a cross-functional team on robotics control interfaces and system optimization, applying OOP and clean-code principles.",
    ],
  },
];
