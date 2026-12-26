export interface ProjectCard {
  id: number;
  image: string[];
  title: string;
  description: string;
  keyHighlights?: string[];
  problemItSolves?: string;
  howIdeaStarted?: string;
  processing?: boolean;
  tags: string[];
  date: string;
  live: string;
  githubClient: string;
  githubServer?: string;
}

export const projectCards: ProjectCard[] = [
  {
    id: 1,
    image: [
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1798325037/frhiocfqrgtrsbokzwep.png",
    ],
    title: "EWU Innovators",
    description:
      "Official full-stack platform for EWU Innovators—East West University's student-led tech and research community. Built with a Next.js App Router frontend and NestJS + PostgreSQL backend, it combines interactive 3D visuals, member and project showcases, technical blogs, moderation queues, and an RBAC dashboard.",
    keyHighlights: [
      "Role-based dashboard for Admins, Team Leads, and Members with invite-only onboarding and public sign-up disabled.",
      "Interactive 3D hero and tech-stack visuals powered by Three.js and GSAP with responsive motion.",
      "Secure session auth via Better Auth with httpOnly cookies, Zod schema validation, email OTP verification, and password reset.",
      "Rich Markdown editor and sanitized renderer for projects, hackathon achievements, and engineering blogs.",
      "Redis Cache-Aside reads, API rate limiting, on-demand ISR revalidation, and dynamic SEO (sitemap.xml & robots.txt).",
      "Multi-stage approval workflows with Cloudinary media pipelines and Resend/Zoho Mail transactional notifications.",
    ],
    problemItSolves:
      "Student tech communities often scatter projects, achievements, and articles across chats and spreadsheets with weak verification, unvalidated payloads, or slow publishing. EWU Innovators centralizes public credibility, editorial review, and squad operations in one system.",
    howIdeaStarted:
      "As East West University builders shipped more projects and contest entries, we wanted a dedicated home pairing high-craft 3D storytelling with strict backend guardrails—where leads validate submissions, cache hot reads, and publish without manual redeploys.",
    tags: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Better Auth",
      "Zod",
      "Cloudinary",
      "Resend",
      "TanStack Query",
      "Tailwind CSS",
      "Three.js",
      "GSAP",
    ],
    date: "26-DEC-2026",
    live: "https://ewuinnovators.com/",
    githubClient: "",
    githubServer: "",
  },
  {
    id: 2,
    image: [
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042039/olm1fcuhjlt0r5ocuzs6.png",
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042004/yj7k4wxkrfuivad4q7x4.png",
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042004/oqjyypsqefiuucduglx6.png",
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042004/miptoyd3clh8yyezr4jx.png",
    ],
    title: "FitRack",
    description:
      "The Fitness Tracker Web Application is a MERN stack platform designed for fitness enthusiasts, trainers, and administrators. It features user authentication, role-based dashboards, trainer booking, Stripe payments, and a dynamic forum.",
    keyHighlights: [
      "Role-based dashboard for Users, Trainers & Admins.",
      "Stripe payment integration for trainer slot booking.",
      "Real-time fitness goal tracking & dynamic forum discussions.",
      "Structured membership system with multiple tiers.",
      "Newsletter subscription & user testimonial system.",
      "Secure authentication powered by Firebase & JWT.",
    ],
    problemItSolves:
      "Managing fitness sessions, booking qualified trainers, and tracking personal goals usually requires multiple fragmented tools. FitRack unifies goal tracking, trainer booking, community support, and payment management into one single platform.",
    howIdeaStarted:
      "Fitness enthusiasts often struggle to find verified trainers and manage their workout schedules seamlessly. I wanted to build a end-to-end platform where clients and certified trainers could interact, schedule sessions, and handle payments effortlessly.",
    tags: [
      "React",
      "Tailwind CSS",
      "Express",
      "MongoDB",
      "Firebase",
      "JWT",
      "Stripe",
    ],
    date: "06-DEC-2024",
    live: "https://fitrackbd.vercel.app/",
    githubClient: "https://github.com/tm-fuad05/fitrack-client",
    githubServer: "https://github.com/tm-fuad05/fitrack-server",
  },
  {
    id: 3,
    image: [
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042055/v0qet0jl4dvarnekkkte.png",
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042051/nws2epcfyfxavot7vh0i.png",
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042044/pogkwxlq92hvpqjoncuh.png",
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042044/hkerqxyqem17ypejtllg.png",
    ],
    title: "PastPortals",
    description:
      "This web application allows users to track, manage, and interact with historical artifacts. Users can log in, add artifacts, and like artifacts while exploring detailed information about each item.",
    keyHighlights: [
      "Full CRUD operations for historical artifact management.",
      "Interactive artifact liking and saved collection system.",
      "Dynamic authentication & protected private routes.",
      "Real-time notifications, modal states & smooth loading animations.",
      "User-contributed artifact showcase & history timeline.",
      "Optimized database queries for fast search and filtering.",
    ],
    problemItSolves:
      "Historical data and rare artifacts are often buried across scattered online archives. PastPortals provides a centralized, crowd-sourced digital museum where history buffs can catalog, preserve, and explore artifact history together.",
    howIdeaStarted:
      "My passion for history inspired me to create a web portal where community members could archive forgotten historical artifacts and discuss their historical context with enthusiasts worldwide.",
    tags: ["React", "Express", "MongoDB", "Firebase", "JWT"],
    date: "09-NOV-2024",
    live: "https://pastportalsbd.vercel.app/",
    githubClient: "https://github.com/tm-fuad05/past-portals-client",
    githubServer: "https://github.com/tm-fuad05/past-portals-server",
  },
  {
    id: 4,
    image: [
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042065/uljcutn731i77lrhpr4g.png",
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042045/kifx1xfntmdbrx6vbsyy.png",
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042046/tsn1ttjfvfgtyx75cxru.png",
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042046/d7nxvaofbxf7wwuis7wx.png",
    ],
    title: "LogicLab.",
    description:
      "LogicLab is a comprehensive React & JavaScript logic showcase engineered to demonstrate essential web development patterns, custom hook architectures, and frontend algorithms.",
    keyHighlights: [
      "Interactive playground for frontend algorithms & custom hooks.",
      "Real-time search filtering, debouncing & throttling demos.",
      "Intersection Observer & DOM visibility tracking examples.",
      "Form validation handlers with dynamic state management.",
      "Clean UI built with React 19 and TypeScript strict mode.",
      "One-click code snippet viewing and execution sandbox.",
    ],
    problemItSolves:
      "Developers often search for clean, well-tested implementations of complex UI logic like debounced inputs, virtual scrolling, and state persistence. LogicLab provides interactive, production-ready reference implementations.",
    howIdeaStarted:
      "While building complex client apps, I repeatedly noticed common UI pattern challenges. I created LogicLab to benchmark, refine, and document high-performance React logic patterns in one reusable repository.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    date: "27-AUG-2026",
    live: "https://mylogiclab.vercel.app",
    githubClient: "https://github.com/tm-fuad05/LogicLab",
  },
  {
    id: 5,
    image: [
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042134/hygj6frxegckox4bseb6.png",
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042068/cihtscif6jab1dk1qofr.png",
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042071/wkmxobbpkjsaxkucqrbp.png",
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042068/vahfjj3es0qnlrryzmxq.png",
    ],
    title: "DevTech Ltd.",
    description:
      "A specialized digital agency driven by a collaborative team of developers and UI/UX designers. We design and engineer end-to-end web applications, dynamic digital products, and high-converting user interfaces.",
    keyHighlights: [
      "High-converting digital agency hero & showcase sections.",
      "Smooth GSAP scroll animations & micro-interactions.",
      "Modern dark theme styled with Shadcn UI & Tailwind CSS.",
      "Full Next.js SSR performance optimization for speed.",
      "Responsive layout tailored across all mobile and desktop screens.",
      "Integrated contact workflow and lead capture form.",
    ],
    problemItSolves:
      "Businesses often struggle to communicate complex technical agency capabilities effectively. DevTech Ltd provides an engaging visual showcase that builds trust and highlights core digital solutions instantly.",
    howIdeaStarted:
      "To showcase our software agency's capability in building high-end web products, we crafted a visually captivating portfolio website with fluid animations and modern design standards.",
    tags: ["Next.js", "Tailwind CSS", "Shadcn UI", "GSAP", "TypeScript"],
    date: "17-FEB-2026",
    live: "https://www.devtechltd.xyz/",
    githubClient: "https://github.com/tm-fuad05/devtech_agency_client",
  },
  {
    id: 6,
    image: [
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042159/al23jpsejjc69n41dhf7.png",
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042139/fxbsrgorrzrwtznskq9v.png",
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042137/sbapcecq3cv1ao76bb3b.png",
      "https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042138/s779ai7gyensfrtge5xq.png",
    ],
    title: "Lingo Bingo",
    description:
      "Lingo Bingo is an engaging vocabulary-building web application built with React and Tailwind CSS. The app focuses on providing learners with a smooth, intuitive, and visually appealing experience.",
    keyHighlights: [
      "Gamified language learning & vocabulary building lessons.",
      "Interactive pronunciation audio support & instant quizzes.",
      "Progress tracking per lesson with visual score badges.",
      "Firebase authentication for personalized user sessions.",
      "Responsive, colorful UI tailored for engaged learning.",
      "Custom vocabulary filters by difficulty and category.",
    ],
    problemItSolves:
      "Traditional vocabulary learning apps feel repetitive and uninspiring. Lingo Bingo gamifies daily word practice with audio, quizzes, and visual progress tracking to make language acquisition fun.",
    howIdeaStarted:
      "Learning new languages requires consistent practice. I wanted to build a lightweight web application that allows learners to practice vocabulary interactively anytime on mobile or web.",
    tags: ["React", "Tailwind CSS", "Firebase", "Audio API"],
    date: "20-AUG-2024",
    live: "https://lingo-bingo-seven.vercel.app/",
    githubClient: "https://github.com/tm-fuad05/Lingo-Bingo",
  },
];
