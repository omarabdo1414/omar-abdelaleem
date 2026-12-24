import Resume from '@/components/about/Resume';
import { ArrowUpRight, Download } from 'lucide-react';

const cvUrl = "/cv/Omar%20Abdelaleem.pdf";

export default function CVPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 rounded-2xl py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 dark:text-white">My Resume</h1>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={cvUrl}
              download="Omar Abdelaleem Ahmed.pdf"
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-5 py-3 font-medium text-white transition-colors hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Download aria-hidden="true" className="h-5 w-5" />
              Download CV
            </a>
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-3 font-medium transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
            >
              Open PDF <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
            </a>
          </div>
        </div>
        <Resume />
      </div>
    </div>
  );
}
