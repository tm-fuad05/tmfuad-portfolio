"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Picture() {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting);
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.figure
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      onClick={() => setActive((prev) => !prev)}
      className="relative rounded-[28px] overflow-hidden aspect-[3/4] max-w-[440px] w-full justify-self-center group cursor-pointer lg:cursor-default"
    >
      <Image
        src="/images/aboutme.jpeg"
        alt="Tanvir Mahmud Fuad"
        fill
        sizes="(max-width: 768px) 100vw, 440px"
        className={`object-cover object-top transition-all duration-500 ${
          active
            ? "grayscale-0 scale-135 lg:grayscale lg:scale-125 lg:group-hover:grayscale-0 lg:group-hover:scale-135"
            : "grayscale scale-125 group-hover:grayscale-0 group-hover:scale-135"
        }`}
      />
    </motion.figure>
  );
}
