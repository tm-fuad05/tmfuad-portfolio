"use client";

import { useRef, useState } from "react";
import SectionTitle from "@/components/shared/SectionTitle";
import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, LucideIcon } from "lucide-react";
import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";
import SendMsg from "./SendMsg";
import ContactInfo from "./ContactInfo";

export interface SocialIcon {
  icon: LucideIcon;
  href: string;
}

export interface Status {
  show: boolean;
  success: boolean;
  message: string;
}

const ContactMe = () => {
  const form = useRef<HTMLFormElement | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [status, setStatus] = useState<Status>({
    show: false,
    success: false,
    message: "",
  });

  const icons: SocialIcon[] = [
    { icon: Github, href: "https://github.com/tm-rounded05" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/tmfuad05/" },
    { icon: Twitter, href: "https://x.com/tm_rounded05" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (form.current) {
        const result: EmailJSResponseStatus = await emailjs.sendForm(
          "service_fwh8eve",
          "template_60bjc2k",
          form.current,
          "vuYSD7atTVsOA0PuN",
        );
        if (result.text === "OK") {
          setStatus({
            show: true,
            success: true,
            message: "Message sent successfully!",
          });
          form.current?.reset();
        }
      }
    } catch {
      setStatus({
        show: true,
        success: false,
        message: "Failed to send message. Please try again.",
      });
    } finally {
      setLoading(false);
      setTimeout(
        () => setStatus({ show: false, success: false, message: "" }),
        3000,
      );
    }
  };

  return (
    <>
      <div className="mx-[6vw] xl:mx-[max(6vw,calc(50vw-620px))] my-16 md:my-[90px] py-16 md:py-20 px-6 text-center border border-[#444] rounded-[28px] bg-[#050505] bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:60px_60px]">
        <h2 className="font-bricolage font-extrabold text-[clamp(28px,3.6vw,48px)] leading-none tracking-[-0.03em] mb-4 text-white">
          Let’s build something amazing.
        </h2>
        <p className="text-[#aaa] text-lg mb-6">
          Have a project or an idea? Tell me about it.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="#contact"
            className="inline-block border border-white bg-white text-black rounded-full px-6 py-3 text-[15px] font-semibold hover:bg-black hover:text-white hover:-translate-y-0.5 transition-all duration-250"
          >
            Send a message
          </a>
          <a
            href="mailto:tm.fuad05@gmail.com"
            className="inline-block border border-white text-white rounded-full px-6 py-3 text-[15px] font-semibold hover:bg-white hover:text-black hover:-translate-y-0.5 transition-all duration-250"
          >
            tm.fuad05@gmail.com
          </a>
        </div>
      </div>

      <section
        id="contact"
        className="bg-black text-white py-[70px] md:py-[100px] px-[6vw] xl:px-[max(6vw,calc(50vw-620px))]"
      >
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h2 className="font-bricolage font-extrabold text-[clamp(32px,4.4vw,60px)] leading-none tracking-[-0.03em]">
            Get In Touch
          </h2>
          <p className="opacity-65 max-w-[520px] text-lg mt-2">
            Get in Touch and Let’s Create Something Amazing
          </p>
        </motion.header>

        <SendMsg
          form={form}
          handleSubmit={handleSubmit}
          status={status}
          loading={loading}
        />
      </section>
    </>
  );
};

export default ContactMe;
