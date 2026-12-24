import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { visibleProjects } from "@/lib/data/projects";

type ProjectPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return visibleProjects.map(({ id }) => ({ id }));
}

async function getProject({ params }: ProjectPageProps) {
  const { id } = await params;
  return visibleProjects.find((project) => project.id === id) ?? notFound();
}

export async function generateMetadata(props: ProjectPageProps): Promise<Metadata> {
  const project = await getProject(props);
  return {
    title: `${project.name} | Omar Abd El-Aleem`,
    description: project.description,
  };
}

export default async function ProjectPage(props: ProjectPageProps) {
  const project = await getProject(props);
  const { details } = project;

  return (
    <article className="mx-auto max-w-6xl space-y-12 px-5 py-10 sm:px-8 sm:py-14 lg:space-y-16">
      <header className="space-y-7">
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          <ArrowLeft aria-hidden="true" size={16} /> All projects
        </Link>
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold text-muted-foreground">
            {project.category === "Practice" ? "Practice project" : project.category}
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{project.name}</h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{project.description}</p>
        </div>
        <ul aria-label="Technologies" className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <li key={tech} className="rounded-full border border-border bg-card px-3 py-1 text-sm">
              {tech}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          {project.demo && (
            <Button asChild className="text-white">
              <a href={project.demo.url} target="_blank" rel="noopener noreferrer">
                {project.demo.label} <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          )}
          <Button asChild variant="outline">
            <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
              <Github aria-hidden="true" /> GitHub source
            </a>
          </Button>
          {details?.readmeUrl && (
            <Button asChild variant="outline">
              <a href={details.readmeUrl} download>
                <BookOpen aria-hidden="true" /> Download README
              </a>
            </Button>
          )}
        </div>
      </header>

      {project.image && (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          sizes="(max-width: 1152px) 100vw, 1088px"
          className="h-auto w-full rounded-2xl border border-border bg-card"
          preload
        />
      )}

      {details && (
        <section aria-labelledby="project-highlights">
          <h2 id="project-highlights" className="mb-5 text-2xl font-semibold tracking-tight">Project highlights</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {details.highlights.map(({ title, description }) => (
              <div key={title} className="rounded-xl border border-border bg-card p-5 sm:p-6">
                <h3 className="mb-2 font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {details?.screenshots && (
        <section aria-labelledby="project-screenshots">
          <h2 id="project-screenshots" className="mb-5 text-2xl font-semibold tracking-tight">Screens from the live site</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {details.screenshots.map(({ src, alt, caption, pageUrl }) => (
              <figure key={caption} className="overflow-hidden rounded-xl border border-border bg-card">
                <a href={src.src} target="_blank" rel="noopener noreferrer" className="block focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
                  <Image src={src} alt={`View full-size screenshot: ${alt}`} sizes="(max-width: 639px) 100vw, 50vw" className="h-auto w-full" />
                </a>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-3 text-sm">
                  <span className="font-medium">{caption}</span>
                  <a
                    href={pageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open live page: ${caption}`}
                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
                  >
                    Open page <ArrowUpRight aria-hidden="true" size={15} />
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
