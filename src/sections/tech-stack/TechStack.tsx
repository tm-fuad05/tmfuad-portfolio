"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { logos } from "@/data/techStackData";
import Tabs from "./Tabs";
import Stacks from "./Stacks";

const TechStack = () => {
  const [activeTab, setActiveTab] = useState("All");

  return (
    <section
      id="tech"
      className="bg-black text-white py-[70px] md:py-[100px] px-[6vw] xl:px-[max(6vw,calc(50vw-620px))]"
    >
      <motion.header
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h2 className="font-bricolage font-extrabold text-[clamp(32px,4.4vw,60px)] leading-none tracking-[-0.03em]">
          Tech Stack
        </h2>
        <p className="opacity-65 max-w-[520px] text-lg mt-2">
          A snapshot of the technologies I use to build robust and modern web
          applications.
        </p>
      </motion.header>

      <Tabs logos={logos} activeTab={activeTab} setActiveTab={setActiveTab} />
      <Stacks logos={logos} activeTab={activeTab} />
    </section>
  );
};

export default TechStack;
