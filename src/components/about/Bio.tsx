import Image from "next/image";
import Link from "next/link";
import { FileText, MapPin } from "lucide-react";
import ProfileImage from "@/public/images/tech/DSC_0629.png";
import { Button } from "@/components/ui/button";

export default function Bio({ heading: Heading }: { heading: "h1" | "h2" }) {
  return (
    <div className="grid items-center gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
      <div>
        <Heading id="about-me" className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          About me
        </Heading>
        <p className="mt-6 max-w-[28ch] text-xl leading-snug font-semibold tracking-tight text-pretty sm:text-2xl lg:text-3xl">
          I’m Omar Abd El-Aleem, a frontend developer and programming instructor.
        </p>
        <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-slate-600 dark:text-slate-300">
          I build web apps with React and TypeScript. At iSchool, I develop learning applications and
          teach students to write and debug code through hands-on projects.
        </p>
        <Button asChild size="lg" className="mt-6 h-11 rounded-lg text-white">
          <Link href="/cv">
            <FileText aria-hidden="true" /> View résumé
          </Link>
        </Button>
      </div>

      <figure className="rounded-3xl bg-[#e6ecf8] p-3 dark:bg-[#202d46]">
        <Image
          src={ProfileImage}
          alt="Omar Abd El-Aleem"
          sizes="(max-width: 767px) calc(100vw - 4rem), (max-width: 1279px) 37vw, 450px"
          className="aspect-[5/4] w-full rounded-2xl object-cover object-[center_38%]"
        />
        <figcaption className="flex items-center gap-2 px-2 pt-3 pb-1 text-sm font-medium text-[#29426d] dark:text-[#d6e4ff]">
          <MapPin aria-hidden="true" size={16} /> Cairo, Egypt
        </figcaption>
      </figure>
    </div>
  );
}
