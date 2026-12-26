"use client";
import { motion } from "framer-motion";
import { projectCards } from "@/data/projectData";

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-white text-black rounded-[28px] py-[70px] md:py-[100px] px-[6vw] xl:px-[max(6vw,calc(50vw-620px))]"
    >
      <motion.header
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h2 className="font-bricolage font-extrabold text-[clamp(32px,4.4vw,60px)] leading-none tracking-[-0.03em]">
          Code In Action
        </h2>
        <p className="opacity-65 max-w-[520px] text-lg mt-2">
          Real-world web applications, production systems, and frontend patterns
          engineered with modern precision.
        </p>
      </motion.header>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-7">
        {projectCards.map((project, idx) => {
          const visibleTags = project.tags.slice(0, 3);
          const extraCount = project.tags.length - 3;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col bg-[#0b0b0b] text-white rounded-[28px] p-3.5 min-w-0 hover:-translate-y-1.5 transition-transform duration-300 group will-change-transform"
            >
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-[18px] overflow-hidden"
              >
                <img
                  src={project.image[0]}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[2/1] object-cover rounded-[18px] grayscale group-hover:grayscale-0 transition-[filter] duration-300"
                />
              </a>

              <div className="flex justify-between items-center gap-3 pt-5 px-2.5">
                <div>
                  <h3 className="font-bricolage font-extrabold text-[28px] leading-tight">
                    {project.title}
                  </h3>
                  <small className="text-sm opacity-60">{project.date}</small>
                </div>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Live ${project.title}`}
                  className="shrink-0 w-[54px] h-[54px] rounded-full bg-white text-black grid place-items-center text-[22px] transition-colors"
                >
                  ↗
                </a>
              </div>

              <p className="pt-3.5 px-2.5 text-[15px] opacity-75 line-clamp-4">
                {project.description}
              </p>

              <ul className="flex flex-wrap gap-1.5 list-none py-4 px-2.5">
                {visibleTags.map((tag) => (
                  <li
                    key={tag}
                    className="border border-[#888]/40 rounded-full px-3 py-0.5 text-xs"
                  >
                    {tag}
                  </li>
                ))}
                {extraCount > 0 && (
                  <li className="border border-[#888]/40 rounded-full px-3 py-0.5 text-xs">
                    +{extraCount}
                  </li>
                )}
              </ul>

              <div
                className={`grid gap-2 pt-3 mt-auto border-t border-[#888]/40 ${
                  project.githubServer ? "grid-cols-2" : "grid-cols-1"
                }`}
              >
                <a
                  href={project.githubClient}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#444] rounded-full py-[11px] px-1.5 text-center font-semibold text-sm hover:bg-white hover:text-black hover:border-white hover:-translate-y-0.5 transition-all duration-300"
                >
                  &lt;/&gt; Client code
                </a>
                {project.githubServer && (
                  <a
                    href={project.githubServer}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#444] rounded-full py-[11px] px-1.5 text-center font-semibold text-sm hover:bg-white hover:text-black hover:border-white hover:-translate-y-0.5 transition-all duration-300"
                  >
                    &lt;/&gt; Server code
                  </a>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
