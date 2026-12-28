"use client";
import { motion } from "framer-motion";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

const SectionTitle = ({ title, subtitle = "" }: SectionTitleProps) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="mb-8"
    >
      <h2 className="text-[42px] lg:text-6xl font-bricolage font-extrabold leading-none tracking-[-0.03em]">
        {title}
      </h2>
      <p className="opacity-65 max-w-[520px] text-lg mt-2">{subtitle}</p>
    </motion.header>
  );
};

export default SectionTitle;
