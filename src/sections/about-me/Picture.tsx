"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Picture() {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="relative rounded-[28px] overflow-hidden aspect-[3/4] max-w-[440px] w-full justify-self-center group"
    >
      <Image
        src="/images/aboutme.jpeg"
        alt="Tanvir Mahmud Fuad"
        fill
        sizes="(max-width: 768px) 100vw, 440px"
        className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
      />
    </motion.figure>
  );
}
