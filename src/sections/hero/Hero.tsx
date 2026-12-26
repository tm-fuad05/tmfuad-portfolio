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
  { link: "https://github.com/tm-rounded05", icon: <FaGithub /> },
];

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-svh flex flex-col justify-center bg-black text-white px-[6vw] xl:px-[max(6vw,calc(50vw-620px))] pt-5 pb-24 overflow-hidden"
    >
      <div className="w-full grid grid-cols-1 md:grid-cols-[minmax(0,680px)_auto] md:justify-center items-center gap-8 md:gap-10 lg:gap-14">
        <Content />
        <Profile />
      </div>
    </section>
  );
};

export default Hero;
