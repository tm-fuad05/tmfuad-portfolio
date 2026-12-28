"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { logos } from "@/data/techStackData";
import Tabs from "./Tabs";
import Stacks from "./Stacks";
import SectionTitle from "@/components/shared/SectionTitle";

const TechStack = () => {
  const [activeTab, setActiveTab] = useState("All");

  return (
    <section
      id="tech"
      className="bg-black text-white py-[70px] md:py-[100px] px-[6vw] xl:px-[max(6vw,calc(50vw-620px))]"
    >
      <SectionTitle
        title="Tech Stack"
        subtitle=" A snapshot of the technologies I use to build robust and modern web applications."
      />

      <Tabs logos={logos} activeTab={activeTab} setActiveTab={setActiveTab} />
      <Stacks logos={logos} activeTab={activeTab} />
    </section>
  );
};

export default TechStack;
