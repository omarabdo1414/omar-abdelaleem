import type { Project } from "../types";
import tashkeelPreview from "@/public/images/projects/tashkeel-live.jpg";
import tashkeelCourses from "@/public/images/projects/tashkeel-courses.jpg";
import tashkeelCourse from "@/public/images/projects/tashkeel-course.jpg";
import tashkeelTracks from "@/public/images/projects/tashkeel-tracks.jpg";
import tashkeelArabic from "@/public/images/projects/tashkeel-courses-ar.jpg";
import lmsPreview from "@/public/images/projects/lms-exam-demo.jpg";
import posPreview from "@/public/images/projects/pos-cashier.png";
import leonPreview from "@/public/images/projects/leon-live.jpg";
import kasperPreview from "@/public/images/projects/kasper-live.jpg";
import portfolioTemplatePreview from "@/public/images/projects/html-css-portfolio-live.jpg";
import specialDesignPreview from "@/public/images/projects/special-design-live.jpg";
import bondiPreview from "@/public/images/projects/bondi-live.jpg";

const github = "https://github.com/omarabdo1414";
const pages = "https://omarabdo1414.github.io";
const tashkeelSite = "https://tashkeel-ten.vercel.app";

export const projects: Project[] = [
  {
    id: "tashkeel",
    name: "Tashkeel",
    category: "Full Stack",
    description: "An Arabic and English programming learning platform with a public course catalog, structured learning tracks, and separate workspaces for students, teachers, and administrators.",
    techStack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS"],
    image: { src: tashkeelPreview, alt: "Tashkeel's English homepage with links to the courses and demo" },
    sourceUrl: `${github}/Tashkeel`,
    demo: { url: `${tashkeelSite}/`, label: "Live demo" },
    featured: true,
    details: {
      highlights: [
        { title: "Course discovery", description: "Browse and filter programming courses, explore tracks in course order, and see each course’s availability and lesson sequence. The public interface supports English and right-to-left Arabic." },
        { title: "From preview to enrollment", description: "Course pages can offer free lesson previews. Signed-in students can request enrollment and see the request status. A request alone does not grant lesson access." },
        { title: "Role-based workspaces", description: "Students, instructors, moderators, and administrators have separate routes. The code includes lesson progress tracking, instructor course management, and administrative catalog tools." },
      ],
      screenshots: [
        { src: tashkeelCourses, alt: "Tashkeel course search and category filters above a grid of programming courses", caption: "English course catalog", pageUrl: `${tashkeelSite}/en/courses` },
        { src: tashkeelArabic, alt: "The Tashkeel course catalog with an Arabic right-to-left interface", caption: "Arabic course catalog", pageUrl: `${tashkeelSite}/ar/courses` },
        { src: tashkeelCourse, alt: "Git and GitHub course page with a free preview and a sign-in link for enrollment", caption: "Course details and lesson preview", pageUrl: `${tashkeelSite}/en/courses/git-github` },
        { src: tashkeelTracks, alt: "Tashkeel learning tracks for computer science, game development, and mobile development", caption: "Structured learning tracks", pageUrl: `${tashkeelSite}/en/tracks` },
      ],
      readmeUrl: "/project-docs/tashkeel/README.md",
    },
  },
  {
    id: "food-ordering",
    name: "Food Ordering App",
    category: "Full Stack",
    description: "A bilingual ordering app with Arabic and English menus, customizable item sizes and extras, and a Redux cart. Prisma models the products, options, and orders in PostgreSQL.",
    techStack: ["Next.js", "React", "TypeScript", "Redux Toolkit", "Prisma", "PostgreSQL"],
    sourceUrl: `${github}/food-ordering`,
    featured: true,
    hidden: true,
  },
  {
    id: "lms",
    name: "Learning Management System",
    category: "Frontend",
    description: "A learning management frontend with lesson pages, exam administration screens, and an interactive sample exam with a timer, question navigation, and scoring.",
    techStack: ["Next.js", "React", "TypeScript", "Redux Toolkit", "Tailwind CSS"],
    image: { src: lmsPreview, alt: "Learning Management System sample exam interface" },
    sourceUrl: `${github}/LMS`,
    demo: { url: "https://lms-lilac-nu.vercel.app/exam-demo", label: "Try the exam demo" },
    featured: true,
    hidden: true,
  },
  {
    id: "basket",
    name: "Basket E-Commerce",
    category: "Full Stack",
    description: "A storefront with product browsing, a cart managed with React Context, Supabase sign-in, and checkout screens.",
    techStack: ["Next.js", "React", "Tailwind CSS", "Supabase"],
    sourceUrl: `${github}/Basket`,
    hidden: true,
  },
  {
    id: "pos-system",
    name: "POS System",
    category: "Frontend",
    description: "A restaurant point-of-sale app with separate cashier and admin workspaces. The cashier can browse the menu, update an order, and calculate the total and change from a single screen.",
    techStack: ["React", "JavaScript", "Vite", "Zustand", "Tailwind CSS"],
    image: { src: posPreview, alt: "Restaurant POS cashier screen showing pizza product cards and an itemized order with quantities, service tax, and total due" },
    sourceUrl: `${github}/pos_eraa`,
    featured: true,
    details: {
      highlights: [
        { title: "Menu browsing", description: "Category shortcuts and a photo-based menu make products easy to find. Each card shows its price and lets the cashier add it directly to the order." },
        { title: "Order totals at a glance", description: "The order panel stays beside the menu as the cashier adds items. Quantity controls update the subtotal, 14% service tax, and total due." },
        { title: "Cash checkout", description: "The checkout modal keeps the order total visible and calculates the change due from the amount entered." },
      ],
    },
  },
  {
    id: "leon",
    name: "Leon Template",
    category: "Practice",
    description: "A responsive agency landing page with services, portfolio, and contact sections.",
    techStack: ["HTML5", "CSS3"],
    image: { src: leonPreview, alt: "Live Leon template showing the agency landing page" },
    sourceUrl: `${github}/HTML_CSS_Template_One`,
    demo: { url: `${pages}/HTML_CSS_Template_One/`, label: "Live demo" },
  },
  {
    id: "kasper",
    name: "Kasper Template",
    category: "Practice",
    description: "A responsive agency template with a portfolio gallery and pricing section.",
    techStack: ["HTML5", "CSS3"],
    image: { src: kasperPreview, alt: "Live Kasper template showing the creative agency homepage" },
    sourceUrl: `${github}/HTML_CSS_Template_Two`,
    demo: { url: `${pages}/HTML_CSS_Template_Two/`, label: "Live demo" },
  },
  {
    id: "html-css-template-three",
    name: "HTML & CSS Portfolio Template",
    category: "Practice",
    description: "A static portfolio layout that explores responsive CSS sections and visual effects.",
    techStack: ["HTML5", "CSS3"],
    image: { src: portfolioTemplatePreview, alt: "Live HTML and CSS portfolio template showing its homepage" },
    sourceUrl: `${github}/HTML_CSS_Template_Three`,
    demo: { url: `${pages}/HTML_CSS_Template_Three/`, label: "Live demo" },
  },
  {
    id: "special-design",
    name: "Special Design",
    category: "Practice",
    description: "A JavaScript landing page with a theme settings panel and interactive gallery.",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    image: { src: specialDesignPreview, alt: "Live Special Design template showing its hero and navigation" },
    sourceUrl: `${github}/JavaScript_Template`,
    demo: { url: `${pages}/JavaScript_Template/`, label: "Live demo" },
  },
  {
    id: "bondi",
    name: "Bondi Template",
    category: "Practice",
    description: "A responsive agency landing page built with Bootstrap layout and components.",
    techStack: ["Bootstrap", "HTML5", "CSS3", "JavaScript"],
    image: { src: bondiPreview, alt: "Live Bondi template showing the agency homepage" },
    sourceUrl: `${github}/Bondi_Bootsrap`,
    demo: { url: `${pages}/Bondi_Bootsrap/`, label: "Live demo" },
  },
];

export const visibleProjects = projects.filter((project) => !project.hidden);
export const featuredProjects = visibleProjects.filter((project) => project.featured);
