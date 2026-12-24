import Image from 'next/image';
import resumePreview from "@/public/cv/resume-preview.png";

const Resume = () => {
  return (
    <div className="mx-auto max-w-3xl overflow-hidden rounded-lg border border-border bg-white shadow-lg">
      <Image
        src={resumePreview}
        alt="Preview of Omar Abd El-Aleem’s front-end developer résumé"
        sizes="(max-width: 800px) 100vw, 768px"
        className="h-auto w-full"
        preload
      />
    </div>
  );
};

export default Resume;
