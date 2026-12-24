import ProjectGrid from "@/components/projects/ProjectGrid";
import { featuredProjects } from "@/lib/data/projects";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function FeaturedProjects() {
  return (
    <section className="scroll-mt-24 px-4 py-16 md:px-10" id="projects">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Featured Projects</h2>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-semibold hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
          >
            All projects <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
        <ProjectGrid projects={featuredProjects} />
      </div>
    </section>
  );
}
