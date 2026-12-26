"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Logo } from "@/data/techStackData";

interface StacksProps {
  logos: Logo[];
  activeTab: string;
}

export default function Stacks({ logos, activeTab }: StacksProps) {
  const [activeItem, setActiveItem] = useState<string | null>(null);

  const filteredLogos =
    activeTab === "All"
      ? logos
      : logos.filter((item) =>
          Array.isArray(item.category)
            ? item.category.includes(activeTab)
            : item.category === activeTab
        );

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(128px,1fr))] gap-3">
      {filteredLogos.map((item, idx) => {
        const isActive = activeItem === item.name;
        return (
          <motion.div
            key={`${activeTab}-${item.name}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: (idx % 8) * 0.04 }}
            onClick={() =>
              setActiveItem((prev) => (prev === item.name ? null : item.name))
            }
            className={`border rounded-[28px] py-[18px] px-1.5 text-center text-[13px] text-white transition-all duration-300 group cursor-pointer lg:cursor-default ${
              isActive
                ? "border-white bg-[#151515] -translate-y-1.5"
                : "border-[#2a2a2a] bg-black hover:border-white hover:bg-[#151515] hover:-translate-y-1.5"
            }`}
          >
            <img
              src={item.logo}
              alt={item.name}
              loading="lazy"
              decoding="async"
              className={`w-[54px] h-[54px] object-contain mx-auto mb-2 mix-blend-screen transition-all duration-300 ${
                isActive ? "grayscale-0" : "grayscale group-hover:grayscale-0"
              }`}
            />
            <span>{item.name}</span>
          </motion.div>
        );
      })}
    </div>
  );
}
