"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Profile() {
  const [active, setActive] = useState(false);

  return (
    <motion.figure
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.2, 0.7, 0.2, 1] }}
      viewport={{ amount: 0.5 }}
      onViewportEnter={() => setActive(true)}
      onViewportLeave={() => setActive(false)}
      onClick={() => setActive((prev) => !prev)}
      className="relative group w-full max-w-[420px] md:max-w-[500px] aspect-[4/5] md:h-[min(calc(100svh-170px),620px)] md:w-auto mx-auto md:mx-0 md:mr-[18px] cursor-pointer lg:cursor-default"
    >
      <div
        className={`absolute inset-0 border border-[#555] rounded-[28px] transition-transform duration-400 pointer-events-none ${
          active
            ? "translate-x-0 translate-y-0 lg:translate-x-[18px] lg:translate-y-[18px] lg:group-hover:translate-x-0 lg:group-hover:translate-y-0"
            : "translate-x-2.5 translate-y-2.5 md:translate-x-[18px] md:translate-y-[18px] lg:group-hover:translate-x-0 lg:group-hover:translate-y-0"
        }`}
      />
      <div className="relative w-full h-full rounded-[28px] overflow-hidden border border-[#2a2a2a] bg-gradient-to-b from-[#1c1c1c] to-[#0a0a0a]">
        <Image
          src="/images/me.png"
          alt="Tanvir Mahmud Fuad"
          fill
          priority
          className={`object-cover object-top transition-all duration-400 ${
            active
              ? "grayscale-0 lg:grayscale lg:group-hover:grayscale-0"
              : "grayscale group-hover:grayscale-0"
          }`}
        />
      </div>
    </motion.figure>
  );
}
