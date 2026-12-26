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
        {"  "}stack: [<span className="text-white">&quot;MERN&quot;</span>,{" "}
        <span className="text-white">&quot;Next.js&quot;</span>,{" "}
        <span className="text-white">&quot;TypeScript&quot;</span>],
      </>
    ),
  },
  {
    num: 6,
    content: <>{"  "}databaseTransition: {"{"}</>,
  },
  {
    num: 7,
    content: (
      <>
        {"    "}from: <span className="text-white">&quot;NoSQL (MongoDB)&quot;</span>,
      </>
    ),
  },
  {
    num: 8,
    content: (
      <>
        {"    "}to: <span className="text-white">&quot;PostgreSQL with Prisma ORM&quot;</span>
      </>
    ),
  },
  {
    num: 9,
    content: <>{"  }"},</>,
  },
  {
    num: 10,
    content: (
      <>
        {"  "}focus: <span className="text-white">&quot;Type-safe, scalable code &amp; robust backends&quot;</span>,
      </>
    ),
  },
  {
    num: 11,
    content: (
      <>
        {"  "}styling: <span className="text-white">&quot;Tailwind CSS&quot;</span>
      </>
    ),
  },
  {
    num: 12,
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
  stack: ["MERN", "Next.js", "TypeScript"],
  databaseTransition: {
    from: "NoSQL (MongoDB)",
    to: "PostgreSQL with Prisma ORM"
  },
  focus: "Type-safe, scalable code & robust backends",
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
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[#222]">
          <i className="w-[11px] h-[11px] rounded-full bg-white" />
          <i className="w-[11px] h-[11px] rounded-full bg-[#555]" />
          <i className="w-[11px] h-[11px] rounded-full bg-[#555]" />

          <div className="flex items-center gap-1 ml-3">
            <button
              onClick={() => setActiveTab("profile")}
              className={`font-mono text-[13px] px-3 py-1 rounded-full transition-colors cursor-pointer ${
                activeTab === "profile"
                  ? "bg-white text-black font-semibold"
                  : "text-[#888] hover:text-white"
              }`}
            >
              profile.ts
            </button>
            <button
              onClick={() => setActiveTab("expertise")}
              className={`font-mono text-[13px] px-3 py-1 rounded-full transition-colors cursor-pointer ${
                activeTab === "expertise"
                  ? "bg-white text-black font-semibold"
                  : "text-[#888] hover:text-white"
              }`}
            >
              expertise.ts
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="ml-auto border border-white rounded-full px-3.5 py-1 text-[13px] font-semibold bg-transparent text-white hover:bg-white hover:text-black hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        <small className="block px-4 py-2 text-[#777] text-xs">
          src › content › {fileName}
        </small>

        <pre className="bg-[#0a0a0a] text-[#bbb] overflow-x-auto text-[13px] py-2.5 font-mono min-h-[265px]">
          <code className="block w-max min-w-full">
            {lines.map((line) => (
              <span key={line.num} className="block pr-4">
                <span className="inline-block w-[46px] mr-3.5 text-right text-[#555] select-none">
                  {line.num}
                </span>
                {line.content}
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
