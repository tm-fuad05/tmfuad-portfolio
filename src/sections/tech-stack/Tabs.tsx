"use client";
import { motion } from "framer-motion";
import { Logo } from "@/data/techStackData";

export default function Tabs({
  logos,
  activeTab,
  setActiveTab,
}: {
  logos: Logo[];
  activeTab: string;
  setActiveTab(tab: string): void;
}) {
  const tabList: string[] = [
    "All",
    ...new Set(logos?.flatMap((logo) => logo.category)),
  ];
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
      {tabList.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
          relative px-5 py-2.5  text-sm md:text-base font-medium
          transition-colors duration-300 border bg-transparent cursor-pointer
          ${
            isActive
              ? "border-blue-500/50 text-white shadow-[0_0_10px_rgba(37,99,235,0.3)]"
              : "border-white/10  text-paragraph hover:bg-slate-900/40 hover:border-white/20"
          }
        `}
          >
            {/* Active linear Background */}
            {isActive && (
              <motion.div
                layoutId="active-pill"
                className="absolute -inset-px  bg-linear-to-br from-primary to-secondary  shadow-lg shadow-blue-500/20"
                transition={{ duration: 0.5 }}
              />
            )}

            {/* Glossy Overlay (Static or Hover) */}
            <div className="absolute -inset-px  bg-linear-to-tr from-white/10 to-transparent opacity-50 pointer-events-none" />

            <span className="relative z-10">{tab}</span>
          </button>
        );
      })}
    </div>
  );
}
