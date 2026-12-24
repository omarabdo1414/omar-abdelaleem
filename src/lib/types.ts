import type { StaticImageData } from "next/image";

export type Skill = {
  name: string;
  icon: React.ReactNode; // Allows you to pass a react-icon component
  color?: string; // Optional: for icon color if needed
};

type ProjectImage = {
  src: StaticImageData;
  alt: string;
};

export type Project = {
  id: string;
  name: string;
  category: "Full Stack" | "Frontend" | "Practice";
  techStack: string[];
  description: string;
  sourceUrl: string;
  image?: ProjectImage;
  demo?: { url: string; label: string };
  featured?: boolean;
  hidden?: boolean;
  details?: {
    highlights: { title: string; description: string }[];
    screenshots?: (ProjectImage & { caption: string; pageUrl: string })[];
    readmeUrl?: string;
  };
};

export type Job = {
  title: string;        // Job title
  company: string;      // Company name
  date: string;         // Period (e.g., "2020 - Present")
  description: string;  // Job description (can be multiple lines, optionally use string[])
};

