import Link from "next/link";
import Bio from "./Bio";
import Skills from "./Skills";
import Timeline from "./Timeline";

const selectedWork = [
  {
    href: "/projects/tashkeel",
    name: "Tashkeel",
    summary: "A bilingual learning platform with programming courses and step-by-step learning tracks.",
  },
  {
    href: "/projects/pos-system",
    name: "Restaurant POS",
    summary: "A cashier workspace for browsing a menu, updating orders, and calculating totals and change.",
  },
];

export default function About({ standalone = false }: { standalone?: boolean }) {
  const SectionHeading = standalone ? "h2" : "h3";

  return (
    <section aria-labelledby="about-me" className="content-container space-y-12 py-12 sm:space-y-16 sm:py-16 lg:py-20">
      <Bio heading={standalone ? "h1" : "h2"} />

      {standalone && (
        <section aria-labelledby="about-work" className="grid gap-5 rounded-2xl bg-[#e6ecf8] p-5 text-[#172847] sm:p-7 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:gap-8 dark:bg-[#202d46] dark:text-[#eef4ff]">
          <h2 id="about-work" className="text-2xl font-bold tracking-tight sm:text-3xl">
            Selected work
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2 sm:gap-8">
            {selectedWork.map(({ href, name, summary }) => (
              <li key={href}>
                <Link href={href} className="rounded-sm text-base font-semibold underline decoration-[#7490bd] underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current">
                  {name}
                </Link>
                <p className="mt-2 text-sm leading-relaxed text-[#3c5071] dark:text-[#d6e4ff]">{summary}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
        <Timeline heading={SectionHeading} />
        <div className="space-y-8">
          <Skills heading={SectionHeading} />
          <section aria-labelledby="about-education">
            <SectionHeading id="about-education" className="text-2xl font-bold tracking-tight">
              Education
            </SectionHeading>
            <p className="mt-3 font-semibold">B.Sc. in Mechatronics Engineering</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Beni-Sweif Technological University<br />
              Oct 2019 – Jun 2023
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
