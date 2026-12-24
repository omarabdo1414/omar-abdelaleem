import type { Project } from "./types";

export type FilterType = "All" | "Next.js" | "React" | "Full Stack" |"JavaScript" | "HTML/CSS";

export interface FilterOption {
  id: FilterType;
  label: string;
}

export const filterOptions: FilterOption[] = [
  { id: "All", label: "All" },
  { id: "Next.js", label: "Next.js" },
  { id: "React", label: "React" },
  { id: "Full Stack", label: "Full Stack" },
  { id: "JavaScript", label: "JavaScript" },
  { id: "HTML/CSS", label: "HTML/CSS" },
];

export function filterProjects(projects: Project[], filter: FilterType): Project[] {
  if (filter === "All") {
    return projects;
  }

  return projects.filter((project) => {
    const techStack = project.techStack.map((tech) => tech.toLowerCase());

    switch (filter) {
      case "Next.js":
        return techStack.includes("next.js") || techStack.includes("nextjs");

      case "React":
        return techStack.some((tech) => tech.includes("react"));

      case "HTML/CSS":
        return techStack.includes("html5") || techStack.includes("css3");

      case "Full Stack":
        return project.category === "Full Stack";

      case "JavaScript":
        return techStack.includes("javascript");

      default:
        return true;
    }
  });
}

