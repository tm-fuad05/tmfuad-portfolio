"use client";
import { useState } from "react";
import { Loader2, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ProjectItem } from "@/types/project";
import useProjects from "@/hooks/useProjects";

function optimizeCloudinary(url: string) {
  if (!url) return url;
  if (url.includes("/image/upload/") && !url.includes("w_800")) {
    return url.replace("/image/upload/", "/image/upload/w_800,q_auto,f_auto/");
  }
  return url;
}

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const { isPending, projects } = useProjects();

  return (
    <section
      id="projects"
      className="bg-white text-black rounded-[28px] py-[70px] md:py-[100px] px-[6vw] xl:px-[max(6vw,calc(50vw-620px))]"
    >
      <header className="mb-8">
        <h2 className="font-bricolage font-extrabold text-[clamp(32px,4.4vw,60px)] leading-none tracking-[-0.03em]">
          Code In Action
        </h2>
        <p className="opacity-65 max-w-[520px] text-lg mt-2">
          Real-world web applications, production systems, and frontend patterns
          engineered with modern precision.
        </p>
      </header>

      {isPending ? (
        <div className="py-20 flex items-center justify-center gap-2.5 text-sm text-[#555]">
          <Loader2 className="size-4 animate-spin text-black" />
          <span>Loading projects...</span>
        </div>
      ) : !projects?.length ? (
        <div className="py-20 text-center text-sm text-[#555]">
          No projects found.
        </div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-7">
          {projects.map((project) => {
            const visibleTags = project.tags?.slice(0, 3) ?? [];
            const extraCount = (project.tags?.length ?? 0) - 3;
            const summary = project.description?.split("\n")[0] ?? "";

            return (
              <article
                key={project._id ?? project.displayOrder}
                onClick={() => setSelectedProject(project)}
                className="flex flex-col bg-[#0b0b0b] text-white rounded-[28px] p-3.5 min-w-0 hover:-translate-y-1.5 transition-transform duration-300 group cursor-pointer"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="block rounded-[18px] overflow-hidden bg-[#151515] text-left cursor-pointer"
                >
                  <img
                    src={optimizeCloudinary(project.image)}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-video object-contain rounded-[18px]"
                  />
                </button>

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
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Live ${project.title}`}
                    className="shrink-0 w-[54px] h-[54px] rounded-full bg-white text-black grid place-items-center text-[22px] transition-colors"
                  >
                    ↗
                  </a>
                </div>

                <p className="pt-3.5 px-2.5 text-[15px] opacity-75 line-clamp-3">
                  {summary}
                </p>

                <div className="px-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-semibold text-white underline underline-offset-4 hover:opacity-75 cursor-pointer"
                  >
                    Read more →
                  </button>
                </div>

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

                {(project.githubClient || project.githubServer) && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className={`grid gap-2 pt-3 mt-auto border-t border-[#888]/40 ${
                      project.githubClient && project.githubServer
                        ? "grid-cols-2"
                        : "grid-cols-1"
                    }`}
                  >
                    {project.githubClient && (
                      <a
                        href={project.githubClient}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-[#444] rounded-full py-[11px] px-1.5 text-center font-semibold text-sm hover:bg-white hover:text-black hover:border-white transition-colors duration-250"
                      >
                        &lt;/&gt; Client code
                      </a>
                    )}
                    {project.githubServer && (
                      <a
                        href={project.githubServer}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-[#444] rounded-full py-[11px] px-1.5 text-center font-semibold text-sm hover:bg-white hover:text-black hover:border-white transition-colors duration-250"
                      >
                        &lt;/&gt; Server code
                      </a>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4"
        >
          <div
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0b0b0b] text-white border-0 sm:border sm:border-[#333] rounded-none sm:rounded-[28px] max-w-3xl w-full h-full sm:h-auto sm:max-h-[90vh] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden p-5 sm:p-8 relative"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="sticky top-0 float-right w-10 h-10 rounded-full bg-white text-black grid place-items-center hover:opacity-80 transition-opacity cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-bricolage font-extrabold text-3xl sm:text-4xl pr-12">
              {selectedProject.title}
            </h3>
            <p className="text-sm text-[#888] mt-1 mb-5">
              {selectedProject.date}
            </p>

            <img
              src={optimizeCloudinary(selectedProject.image)}
              alt={selectedProject.title}
              className="w-full aspect-[2/1] object-cover rounded-[18px] mb-6"
            />

            <div className="text-[#ccc] text-[15px] leading-relaxed mb-6 space-y-4">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: ({ children }) => (
                    <h3 className="font-bricolage font-bold text-2xl text-white mt-6 mb-2">
                      {children}
                    </h3>
                  ),
                  h2: ({ children }) => (
                    <h3 className="font-bricolage font-bold text-xl text-white mt-6 mb-2">
                      {children}
                    </h3>
                  ),
                  h3: ({ children }) => (
                    <h4 className="font-bricolage font-bold text-lg text-white mt-5 mb-2">
                      {children}
                    </h4>
                  ),
                  p: ({ children }) => (
                    <p className="text-[#ccc] leading-relaxed">{children}</p>
                  ),
                  ul: ({ children }) => (
                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#bbb]">
                      {children}
                    </ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="list-decimal pl-5 space-y-1.5 text-sm text-[#bbb]">
                      {children}
                    </ol>
                  ),
                  li: ({ children }) => <li>{children}</li>,
                  strong: ({ children }) => (
                    <strong className="font-semibold text-white">
                      {children}
                    </strong>
                  ),
                  code: ({ children }) => (
                    <code className="bg-white/10 text-white px-1.5 py-0.5 rounded text-xs font-mono">
                      {children}
                    </code>
                  ),
                }}
              >
                {selectedProject.description}
              </ReactMarkdown>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-[#444] rounded-full px-3 py-1 text-xs text-[#ddd]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-[#222]">
              <a
                href={selectedProject.live}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-black rounded-full px-6 py-2.5 text-sm font-semibold hover:opacity-85 transition-opacity"
              >
                Live Site ↗
              </a>
              {selectedProject.githubClient && (
                <a
                  href={selectedProject.githubClient}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#444] text-white rounded-full px-6 py-2.5 text-sm font-semibold hover:bg-white hover:text-black transition-colors"
                >
                  &lt;/&gt; Client code
                </a>
              )}
              {selectedProject.githubServer && (
                <a
                  href={selectedProject.githubServer}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#444] text-white rounded-full px-6 py-2.5 text-sm font-semibold hover:bg-white hover:text-black transition-colors"
                >
                  &lt;/&gt; Server code
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
