import type { Job } from "@/lib/types";

export default function JobCard({ title, company, location, date, highlights }: Job) {
  return (
    <li className="relative ps-5 before:absolute before:start-[-0.3125rem] before:top-2 before:size-2.5 before:rounded-full before:bg-[#31558e] dark:before:bg-[#9ab6ed]">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-lg font-semibold">{title}</p>
        <p className="text-sm text-slate-600 dark:text-slate-300">{date}</p>
      </div>
      <p className="mt-1 text-sm font-medium text-[#29426d] dark:text-[#d6e4ff]">{company}, {location}</p>
      <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
        {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
      </ul>
    </li>
  );
}
