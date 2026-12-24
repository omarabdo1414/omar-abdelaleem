import type { Metadata } from "next";
import About from "@/components/about/About";

export const metadata: Metadata = {
  title: "About | Omar Abd El-Aleem",
  description: "Meet Omar Abd El-Aleem, a frontend developer and coding instructor based in Cairo, Egypt.",
};

export default function AboutPage() {
  return <About standalone />;
}
