"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Profile() {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.2, 0.7, 0.2, 1] }}
      className="relative group w-full max-w-[420px] md:max-w-[500px] aspect-[4/5] md:h-[min(calc(100svh-170px),620px)] md:w-auto mx-auto md:mx-0 md:mr-[18px]"
    >
      <div className="absolute inset-0 border border-[#666] rounded-[28px] translate-x-2.5 translate-y-2.5 md:translate-x-[18px] md:translate-y-[18px] group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-400 pointer-events-none" />
      <Image
        src="/images/me.png"
        alt="Tanvir Mahmud Fuad"
        fill
        priority
        className="relative object-cover object-top rounded-[28px] grayscale group-hover:grayscale-0 transition-all duration-400"
      />
    </motion.figure>
  );
}
