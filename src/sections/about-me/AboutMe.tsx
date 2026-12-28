"use client";
import { motion } from "framer-motion";
import Picture from "./Picture";
import CodeBlock from "./CodeBlock";
import SectionTitle from "@/components/shared/SectionTitle";

const AboutMe = () => {
  return (
    <section
      id="about"
      className="bg-white text-black rounded-[28px] py-[70px] md:py-[100px] px-[6vw] xl:px-[max(6vw,calc(50vw-620px))]"
    >
      <SectionTitle
        title="About Me"
        subtitle="  Architecting Scalable Systems & Type-Safe Web Applications"
      />

      <div className="grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-7 md:gap-[clamp(28px,5vw,80px)] items-center">
        <Picture />
        <CodeBlock />
      </div>
    </section>
  );
};

export default AboutMe;
