"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  User,
  Layers,
  LayoutGrid,
  PenLine,
  GraduationCap,
  Send,
} from "lucide-react";

const navItems = [
  { id: "about", label: "About", icon: User },
  { id: "tech", altId: "tech-stack", label: "Tech", icon: Layers },
  { id: "projects", label: "Projects", icon: LayoutGrid },
  { id: "blog", label: "Blog", icon: PenLine },
  { id: "education", label: "Education", icon: GraduationCap },
];

const Navbar = () => {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const sectionIds = [
      "home",
      "about",
      "tech",
      "tech-stack",
      "projects",
      "blog",
      "education",
      "contact",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id === "home" || id === "contact") {
              setActive("");
            } else if (id === "tech-stack") {
              setActive("tech");
            } else {
              setActive(id);
            }
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Primary Navigation"
      className="fixed bottom-[calc(env(safe-area-inset-bottom,0px)+14px)] left-1/2 -translate-x-1/2 z-50 w-[calc(100%-20px)] max-w-[480px] md:w-max md:max-w-[96vw] flex flex-nowrap items-center justify-center gap-0 md:gap-1 p-[5px] md:p-2 bg-black/90 border border-[#555] rounded-[30px] md:rounded-[40px] backdrop-blur-md"
    >
      <Link
        href="/#home"
        aria-label="Home"
        className="hidden md:grid place-items-center relative bg-white rounded-full w-[56px] h-[56px] mr-[22px] shrink-0 after:content-[''] after:absolute after:-right-[14px] after:top-3 after:bottom-3 after:w-px after:bg-[#666]"
      >
        <Image
          src="/images/logo2.png"
          alt="TM Fuad logo"
          width={30}
          height={30}
          className="w-[30px] h-[30px] object-contain invert"
        />
      </Link>

      <div className="relative flex items-center flex-1 md:flex-none">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              className={`relative z-10 flex flex-col items-center justify-center gap-0.5 h-[50px] md:h-[52px] flex-1 md:flex-none md:min-w-[72px] px-0 md:px-2.5 text-[10px] md:text-[11px] rounded-[25px] md:rounded-[26px] transition-colors ${
                isActive ? "text-black" : "text-white hover:text-white/80"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 bg-white rounded-[25px] md:rounded-[26px] -z-10"
                />
              )}
              <Icon className="w-5 h-5 stroke-[1.7]" aria-hidden="true" />
              <span className="max-[359px]:text-[8.5px]">{item.label}</span>
            </Link>
          );
        })}
      </div>

      <Link
        href="/#contact"
        className="flex flex-col items-center justify-center gap-0.5 h-[50px] md:h-[52px] flex-1 md:flex-none md:min-w-[72px] px-0 md:px-2.5 text-[10px] md:text-[11px] rounded-[25px] md:rounded-[26px] text-white hover:bg-white hover:text-black transition-colors"
      >
        <Send className="w-5 h-5 stroke-[1.7]" aria-hidden="true" />
        <span className="max-[359px]:text-[8.5px]">Contact</span>
      </Link>
    </nav>
  );
};

export default Navbar;
