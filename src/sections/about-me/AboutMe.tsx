"use client";
import { motion } from "framer-motion";
import Picture from "./Picture";
import CodeBlock from "./CodeBlock";

const AboutMe = () => {
  return (
    <section
      id="about"
      className="bg-white text-black rounded-[28px] py-[70px] md:py-[100px] px-[6vw] xl:px-[max(6vw,calc(50vw-620px))]"
    >
      <motion.header
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h2 className="font-bricolage font-extrabold text-[clamp(32px,4.4vw,60px)] leading-none tracking-[-0.03em]">
          About Me
        </h2>
        <p className="opacity-65 max-w-[520px] text-lg mt-2">
          Architecting Scalable Systems &amp; Type-Safe Web Applications
        </p>
      </motion.header>

      <div className="grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-7 md:gap-[clamp(28px,5vw,80px)] items-center">
        <Picture />
        <CodeBlock />
      </div>
    </section>
  );
};

export default AboutMe;
