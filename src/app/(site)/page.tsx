import Hero from "@/components/landing/Hero";
import ContactSection from "@/components/landing/ContactSection";
import About from "@/components/about/About";
import FeaturedProjects from "./_components/FeaturedProjects";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <About />
      <ContactSection />
    </>
  );
}
