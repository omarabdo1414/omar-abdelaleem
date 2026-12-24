import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center px-4 py-20 text-center">
      <div className="space-y-5">
        <p className="text-6xl font-bold text-primary">404</p>
        <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
        <p className="text-muted-foreground">The page may have moved or been removed.</p>
        <div className="flex flex-wrap justify-center gap-3 pt-3">
          <Button asChild><Link href="/">Back to Home</Link></Button>
          <Button asChild variant="outline"><Link href="/projects">View Projects</Link></Button>
          <Button asChild variant="outline"><Link href="/contact">Contact</Link></Button>
        </div>
      </div>
    </section>
  );
}
