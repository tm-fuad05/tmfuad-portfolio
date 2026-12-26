"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const profileLines = [
  {
    num: 1,
    content: (
      <>
        <span className="text-[#888] font-semibold">export const</span>{" "}
        developer = {"{"}
      </>
    ),
  },
  {
    num: 2,
    content: (
      <>
        {"  "}name: <span className="text-white">&quot;Tanvir Mahmud Fuad&quot;</span>,
      </>
    ),
  },
  {
    num: 3,
    content: (
      <>
        {"  "}role: <span className="text-white">&quot;Software Developer&quot;</span>,
      </>
    ),
  },
  {
    num: 4,
    content: (
      <>
        {"  "}experience: <span className="text-white">&quot;2 years of coding&quot;</span>,
      </>
    ),
  },
  {
    num: 5,
    content: (
      <>
        {"  "}stack: [<span className="text-white">&quot;Next.js&quot;</span>,{" "}
        <span className="text-white">&quot;TypeScript&quot;</span>,{" "}
        <span className="text-white">&quot;PostgreSQL&quot;</span>,{" "}
        <span className="text-white">&quot;Prisma&quot;</span>,{" "}
        <span className="text-white">&quot;MERN&quot;</span>],
      </>
    ),
  },
  {
    num: 6,
    content: (
      <>
        {"  "}focus: <span className="text-white">&quot;System Design, Architecture &amp; Scalable Backends&quot;</span>,
      </>
    ),
  },
  {
    num: 7,
    content: (
      <>
        {"  "}styling: <span className="text-white">&quot;Tailwind CSS&quot;</span>
      </>
    ),
  },
  {
    num: 8,
    content: <>{"};"}</>,
  },
];

const expertiseLines = [
  {
    num: 1,
    content: (
      <>
        <span className="text-[#888] font-semibold">export const</span>{" "}
        expertise = {"{"}
      </>
    ),
  },
  {
    num: 2,
    content: (
      <>
        {"  "}frontend: [<span className="text-white">&quot;Next.js&quot;</span>,{" "}
        <span className="text-white">&quot;React&quot;</span>,{" "}
        <span className="text-white">&quot;TypeScript&quot;</span>,{" "}
        <span className="text-white">&quot;Tailwind CSS&quot;</span>],
      </>
    ),
  },
  {
    num: 3,
    content: (
      <>
        {"  "}backend: [<span className="text-white">&quot;Node.js&quot;</span>,{" "}
        <span className="text-white">&quot;Express.js&quot;</span>,{" "}
        <span className="text-white">&quot;Nest.js&quot;</span>],
      </>
    ),
  },
  {
    num: 4,
    content: (
      <>
        {"  "}databases: [<span className="text-white">&quot;PostgreSQL&quot;</span>,{" "}
        <span className="text-white">&quot;MongoDB&quot;</span>,{" "}
        <span className="text-white">&quot;Redis&quot;</span>],
      </>
    ),
  },
  {
    num: 5,
    content: (
      <>
        {"  "}orm: [<span className="text-white">&quot;Prisma&quot;</span>,{" "}
        <span className="text-white">&quot;Mongoose&quot;</span>],
      </>
    ),
  },
  {
    num: 6,
    content: (
      <>
        {"  "}auth: [<span className="text-white">&quot;JWT&quot;</span>,{" "}
        <span className="text-white">&quot;BetterAuth&quot;</span>,{" "}
        <span className="text-white">&quot;Clerk&quot;</span>],
      </>
    ),
  },
  {
    num: 7,
    content: (
      <>
        {"  "}stateAndValidation: [<span className="text-white">&quot;TanStack&quot;</span>,{" "}
        <span className="text-white">&quot;Zustand&quot;</span>,{" "}
        <span className="text-white">&quot;Zod&quot;</span>],
      </>
    ),
  },
  {
    num: 8,
    content: <>{"};"}</>,
  },
];

const rawCodes = {
  profile: `export const developer = {
  name: "Tanvir Mahmud Fuad",
  role: "Software Developer",
  experience: "2 years of coding",
  stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "MERN"],
  focus: "System Design, Architecture & Scalable Backends",
  styling: "Tailwind CSS"
};`,
  expertise: `export const expertise = {
  frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  backend: ["Node.js", "Express.js", "Nest.js"],
  databases: ["PostgreSQL", "MongoDB", "Redis"],
  orm: ["Prisma", "Mongoose"],
  auth: ["JWT", "BetterAuth", "Clerk"],
  stateAndValidation: ["TanStack", "Zustand", "Zod"]
};`,
};

export default function CodeBlock() {
  const [activeTab, setActiveTab] = useState<"profile" | "expertise">("profile");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(rawCodes[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = activeTab === "profile" ? profileLines : expertiseLines;
  const fileName = activeTab === "profile" ? "profile.ts" : "expertise.ts";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="min-w-0"
    >
      <p className="font-bricolage font-semibold text-[clamp(22px,2.4vw,34px)] leading-tight mb-8">
        “You’re never behind — You only pick up from where you paused.”
      </p>

      <div className="border border-[#333] rounded-[28px] overflow-hidden bg-[#0a0a0a] text-white">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-3 border-b border-[#222]">
          <i className="hidden sm:inline-block w-[11px] h-[11px] rounded-full bg-white" />
          <i className="hidden sm:inline-block w-[11px] h-[11px] rounded-full bg-[#555]" />
          <i className="hidden sm:inline-block w-[11px] h-[11px] rounded-full bg-[#555]" />

          <div className="flex items-center gap-1.5 sm:ml-3">
            <button
              onClick={() => setActiveTab("profile")}
              className={`font-mono text-[11px] sm:text-[13px] px-2.5 sm:px-3 py-1 rounded-full border transition-colors cursor-pointer ${
                activeTab === "profile"
                  ? "bg-white text-black border-white font-semibold"
                  : "text-[#aaa] border-[#333] hover:text-white hover:border-[#666]"
              }`}
            >
              profile.ts
            </button>
            <button
              onClick={() => setActiveTab("expertise")}
              className={`font-mono text-[11px] sm:text-[13px] px-2.5 sm:px-3 py-1 rounded-full border transition-colors cursor-pointer ${
                activeTab === "expertise"
                  ? "bg-white text-black border-white font-semibold"
                  : "text-[#aaa] border-[#333] hover:text-white hover:border-[#666]"
              }`}
            >
              expertise.ts
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="ml-auto border border-white rounded-full px-3 sm:px-3.5 py-1 text-[11px] sm:text-[13px] font-semibold bg-transparent text-white hover:bg-white hover:text-black hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        <small className="block px-3 sm:px-4 py-2 text-[#777] text-xs">
          src › content › {fileName}
        </small>

        <pre className="bg-[#0a0a0a] text-[#bbb] overflow-x-hidden text-[11px] sm:text-[13px] py-2.5 font-mono min-h-[265px] whitespace-pre-wrap break-words">
          <code className="block w-full">
            {lines.map((line) => (
              <span
                key={line.num}
                className="flex items-start pr-3 sm:pr-4"
              >
                <span className="shrink-0 w-7 sm:w-[46px] mr-2 sm:mr-3.5 text-right text-[#555] select-none">
                  {line.num}
                </span>
                <span className="min-w-0 flex-1">{line.content}</span>
              </span>
            ))}
          </code>
        </pre>

        <div className="flex flex-wrap justify-between gap-2 px-4 py-2 border-t border-[#222] text-xs text-[#888]">
          <span>main · 0 errors, 0 warnings</span>
          <span>UTF-8 · TypeScript React</span>
        </div>
      </div>
    </motion.div>
  );
}
