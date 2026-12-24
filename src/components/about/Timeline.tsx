import { experiences } from "@/lib/constants";
import JobCard from "./jobCard";

export default function Timeline({ heading: Heading }: { heading: "h2" | "h3" }) {
  return (
    <section aria-labelledby="about-experience">
      <Heading id="about-experience" className="text-2xl font-bold tracking-tight sm:text-3xl">
        Experience
      </Heading>
      <ol className="mt-6 space-y-7 border-s border-[#c5d2eb] dark:border-[#415479]">
        {experiences.map((job) => (
          <JobCard key={job.company} {...job} />
        ))}
      </ol>
    </section>
  );
}
