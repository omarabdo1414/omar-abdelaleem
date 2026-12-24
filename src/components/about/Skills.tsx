import { skillGroups } from "@/lib/constants";

export default function Skills({ heading: Heading }: { heading: "h2" | "h3" }) {
  return (
    <section aria-labelledby="about-skills">
      <Heading id="about-skills" className="text-2xl font-bold tracking-tight sm:text-3xl">
        Skills
      </Heading>
      <dl className="mt-5 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-700 dark:border-slate-700">
        {skillGroups.map(({ label, skills }) => (
          <div key={label} className="py-4">
            <dt className="mb-2 text-sm font-semibold text-[#29426d] dark:text-[#d6e4ff]">{label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li key={skill} className="rounded-md bg-white px-2.5 py-1 text-sm ring-1 ring-inset ring-slate-200 dark:bg-[#1a2437] dark:ring-slate-700">
                    {skill}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
