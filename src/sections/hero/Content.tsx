"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tmfuad05/" },
  { label: "X", href: "https://x.com/tm_rounded05" },
  { label: "Facebook", href: "https://www.facebook.com/tmfuad05" },
  { label: "GitHub", href: "https://github.com/tm-fuad05" },
];

export default function Content() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
      className="min-w-0"
    >
      <div className="flex flex-nowrap items-center gap-1.5 sm:gap-2">
        <p className="inline-flex items-center gap-1.5 sm:gap-2.5 border border-[#333] rounded-full px-2.5 py-1 md:px-4 md:py-1.5 text-[11px] sm:text-[13px] md:text-[15px] text-white whitespace-nowrap">
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white shrink-0 animate-pulse" />
          Open to new projects
        </p>
        <p className="inline-flex items-center gap-1.5 sm:gap-2.5 border border-[#333] rounded-full px-2.5 py-1 md:px-4 md:py-1.5 text-[11px] sm:text-[13px] md:text-[15px] text-white whitespace-nowrap">
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white shrink-0 animate-pulse" />
          2+ Years of Building
        </p>
      </div>

      <h1 className="font-bricolage font-extrabold text-[clamp(42px,10.5vw,88px)] leading-none tracking-[-0.04em] text-white my-4 md:my-5">
        Hi, I’m Tanvir
        <br />
        Mahmud{" "}
        <span className="relative inline-block">
          Fuad.
          <svg
            viewBox="0 0 200 18"
            fill="none"
            aria-hidden="true"
            className="absolute -bottom-2 left-0 w-full h-3 md:h-4 text-white"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M3 14C55 3 145 3 197 12"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
            />
          </svg>
        </span>
      </h1>

      <h3 className="font-bricolage font-semibold text-[#999] text-[clamp(18px,3.2vh,32px)] leading-tight">
        Next.js, TypeScript, PostgreSQL &amp; Prisma
      </h3>

      <p className="text-[#bbb] text-[15.5px] md:text-[clamp(17px,2.5vh,21px)] leading-relaxed max-w-[620px] mt-3 md:mt-4">
        I design and build high-performance, type-safe web applications with a
        strong focus on system design, clean architecture, and scalable backend
        systems.
      </p>

      <div className="flex flex-wrap items-center gap-2.5 mt-5 md:mt-6">
        <Link
          href="#projects"
          className="inline-block border border-white bg-white text-black rounded-full px-6 py-2.5 md:px-7 md:py-3 text-[15px] md:text-[17px] font-semibold hover:bg-black hover:text-white hover:-translate-y-0.5 transition-all duration-250"
        >
          View Projects
        </Link>
        <a
          href="/Tanvir-Mahmud-Fuad-Resume.pdf"
          download="tmfuad_resume.pdf"
          className="inline-block border border-white text-white rounded-full px-6 py-2.5 md:px-7 md:py-3 text-[15px] md:text-[17px] font-semibold hover:bg-white hover:text-black hover:-translate-y-0.5 transition-all duration-250"
        >
          Download Resume
        </a>
      </div>

      <div className="flex flex-wrap gap-5 mt-6 md:mt-7 font-semibold text-[15px] md:text-[17px] text-white">
        {socialLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-70 transition-opacity"
          >
            {item.label}
          </a>
        ))}
      </div>
    </motion.div>
  );
}
