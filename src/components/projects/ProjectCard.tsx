import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/lib/types";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm">
      {project.image && (
        <div className="relative aspect-2/1 overflow-hidden border-b border-border bg-muted">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 400px"
            className="object-cover object-top"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {project.category === "Practice" ? "Practice project" : project.category}
          </p>
          <h3 className="text-xl font-semibold tracking-tight">{project.name}</h3>
        </div>
        <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <li key={tech} className="rounded-full border border-border bg-muted px-2.5 py-1 text-xs">
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <Link
            href={`/projects/${project.id}`}
            aria-label={`Details for ${project.name}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-semibold hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
          >
            Details <ArrowRight aria-hidden="true" size={15} />
          </Link>
          {project.demo && (
            <a
              href={project.demo.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.demo.label} for ${project.name}`}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white hover:bg-primary/85 focus-visible:ring-2 focus-visible:ring-ring"
            >
              {project.demo.label} <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          )}
          <a
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`GitHub source for ${project.name}`}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-semibold hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Github aria-hidden="true" size={15} /> GitHub
          </a>
        </div>
      </div>
    </article>
  );
}
