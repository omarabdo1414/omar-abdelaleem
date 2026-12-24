import type { StaticImageData } from "next/image";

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
  title: string;
  company: string;
  location: string;
  date: string;
  highlights: string[];
};

