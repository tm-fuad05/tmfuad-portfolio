"use client";
import { motion } from "framer-motion";
import { educationEntries } from "@/data/educationData";
import SectionTitle from "@/components/shared/SectionTitle";

const Education = () => {
  return (
    <section
      id="education"
      className="bg-white text-black rounded-[28px] py-[70px] md:py-[100px] px-[6vw] xl:px-[max(6vw,calc(50vw-620px))]"
    >
      <SectionTitle title="Education" />

      <ul className="list-none p-0">
        {educationEntries.map((entry, idx) => (
          <motion.li
            key={entry.degree}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-2 sm:gap-6 py-6 sm:py-8 border-t border-[#ccc]"
          >
            <span className="font-semibold text-base sm:text-xl leading-snug">
              {entry.kind === "ongoing"
                ? entry.statusLabel || "Ongoing"
                : entry.passingYear}
            </span>
            <div>
              <h3 className="font-bricolage font-extrabold text-[clamp(22px,2.4vw,30px)] leading-[1.3]">
                {entry.degree}
              </h3>
              <p className="text-base sm:text-lg leading-[1.7] text-[#333] max-w-[60ch] mt-2">
                <b>
                  {entry.institution}, {entry.location}
                </b>
              </p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default Education;
