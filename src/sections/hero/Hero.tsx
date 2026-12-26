"use client";
import { ReactNode } from "react";
import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Content from "./Content";
import Profile from "./Profile";

export interface SocialIcon {
  link: string;
  icon: ReactNode;
}

export const socialIcons: SocialIcon[] = [
  { link: "https://www.linkedin.com/in/tmfuad05/", icon: <FaLinkedinIn /> },
  { link: "https://x.com/tm_rounded05", icon: <FaXTwitter /> },
  { link: "https://www.facebook.com/tmfuad05", icon: <FaFacebookF /> },
  { link: "https://github.com/tm-fuad05", icon: <FaGithub /> },
];

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-svh flex flex-col justify-center bg-black text-white px-[6vw] xl:px-[max(6vw,calc(50vw-620px))] pt-5 pb-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-white/[0.07] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black_35%,transparent_90%)]"
      />
      <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-[minmax(0,680px)_auto] md:justify-center items-center gap-8 md:gap-10 lg:gap-14">
        <Content />
        <Profile />
      </div>
    </section>
  );
};

export default Hero;
