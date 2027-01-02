"use client";
import { motion } from "framer-motion";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

const SectionTitle = ({ title, subtitle = "" }: SectionTitleProps) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8 will-change-transform"
    >
      <h2 className="text-[42px] lg:text-6xl font-bricolage font-extrabold leading-none tracking-[-0.03em]">
        {title}
      </h2>
      {subtitle && (
        <p className="opacity-65 max-w-[520px] text-lg mt-2">{subtitle}</p>
      )}
    </motion.header>
  );
};

export default SectionTitle;
