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
        className={`absolute inset-0 border border-[#555] rounded-tl-[140px] rounded-br-[140px] rounded-tr-[28px] rounded-bl-[28px] transition-transform duration-400 pointer-events-none ${
          active
            ? "translate-x-0 translate-y-0 lg:translate-x-[18px] lg:translate-y-[18px] lg:group-hover:translate-x-0 lg:group-hover:translate-y-0"
            : "translate-x-2.5 translate-y-2.5 md:translate-x-[18px] md:translate-y-[18px] lg:group-hover:translate-x-0 lg:group-hover:translate-y-0"
        }`}
      />
      <div className="relative w-full h-full rounded-tl-[140px] rounded-br-[140px] rounded-tr-[28px] rounded-bl-[28px] p-3 border border-[#555] bg-[#0a0a0a]">
        <div className="relative w-full h-full rounded-tl-[130px] rounded-br-[130px] rounded-tr-[18px] rounded-bl-[18px] overflow-hidden bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.12),transparent_65%),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:100%_100%,32px_32px,32px_32px]">
          <Image
            src="/images/me.png"
            alt="Tanvir Mahmud Fuad"
            fill
            priority
            className={`object-cover object-top rounded-tl-[130px] rounded-br-[130px] rounded-tr-[18px] rounded-bl-[18px] transition-all duration-400 ${
              active
                ? "grayscale-0 lg:grayscale lg:group-hover:grayscale-0"
                : "grayscale group-hover:grayscale-0"
            }`}
          />
        </div>
      </div>
    </motion.figure>
  );
}
