"use client";
import { motion } from "framer-motion";
import { Logo } from "@/data/techStackData";

interface StacksProps {
  logos: Logo[];
  activeTab: string;
}

export default function Stacks({ logos, activeTab }: StacksProps) {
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
      {filteredLogos.map((item, idx) => (
        <motion.div
          key={item.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: (idx % 8) * 0.05 }}
          className="border border-[#2a2a2a] rounded-[28px] py-[18px] px-1.5 text-center text-[13px] text-white bg-black hover:border-white hover:bg-[#151515] hover:-translate-y-1.5 transition-all duration-300 group"
        >
          <img
            src={item.logo}
            alt={item.name}
            loading="lazy"
            className="w-[54px] h-[54px] object-contain mx-auto mb-2 mix-blend-screen grayscale group-hover:grayscale-0 transition-all duration-300"
          />
          <span>{item.name}</span>
        </motion.div>
      ))}
    </div>
  );
}
