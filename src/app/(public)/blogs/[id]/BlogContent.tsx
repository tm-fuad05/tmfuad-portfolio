"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function BlogContent({
  title,
  titleB,
  titleE,
  image,
  descriptionB,
  descriptionE,
  dateLabel,
}: {
  title?: string;
  titleB?: string;
  titleE?: string;
  image?: string;
  descriptionB?: string;
  descriptionE?: string;
  dateLabel?: string;
}) {
  const [language, setLanguage] = useState<"bangla" | "english">("english");

  const activeTitle = language === "bangla" ? titleB || title : titleE || title;
  const activeDescription =
    language === "bangla" ? descriptionB || "" : descriptionE || "";

  return (
    <>
      {/* Top: Language Switcher & Full-Width Title */}
      <div className="mb-8">
        <div className="inline-flex items-center border border-[#333] rounded-full p-1 mb-5 bg-[#0a0a0a]">
          <button
            type="button"
            onClick={() => setLanguage("english")}
            className={`px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-full transition-colors cursor-pointer ${
              language === "english"
                ? "bg-white text-black"
                : "text-[#999] hover:text-white"
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLanguage("bangla")}
            className={`px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-full transition-colors cursor-pointer ${
              language === "bangla"
                ? "bg-white text-black"
                : "text-[#999] hover:text-white"
            }`}
          >
            বাংলা
          </button>
        </div>

        <h1 className="font-bricolage font-extrabold text-[clamp(24px,3.2vw,40px)] text-white leading-[1.15] tracking-[-0.03em]">
          {activeTitle}
        </h1>
      </div>

      <div className="border-y border-[#333] py-3.5 mb-8 flex flex-wrap items-center justify-between gap-4 text-sm text-[#aaa]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-[#444] shrink-0">
            <img
              src="/images/aboutme.jpeg"
              alt="Tanvir Mahmud Fuad"
              className="w-full h-full object-cover object-top scale-125"
            />
          </div>
          <span className="font-semibold text-white">Tanvir Mahmud Fuad</span>
        </div>
        <span>{dateLabel || "Featured Article"}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-8 lg:gap-12 items-start">
        {/* Left Column: Markdown Content */}
        <div className="min-w-0 order-2 lg:order-1">
          <div className="max-w-none text-[#ccc] leading-relaxed">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => (
                  <h1 className="font-bricolage font-extrabold text-2xl sm:text-3xl text-white mt-8 mb-4">
                    {children}
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2 className="font-bricolage font-bold text-xl sm:text-2xl text-white mt-7 mb-3">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="font-bricolage font-semibold text-lg sm:text-xl text-white mt-6 mb-2.5">
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p className="text-[16px] sm:text-[17px] leading-[1.8] text-[#ccc] mb-4">
                    {children}
                  </p>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc pl-6 space-y-2 mb-5 text-[#ccc]">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal pl-6 space-y-2 mb-5 text-[#ccc]">
                    {children}
                  </ol>
                ),
                li: ({ children }) => (
                  <li className="leading-[1.7]">{children}</li>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-white pl-4 italic text-white/90 my-6">
                    {children}
                  </blockquote>
                ),
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline underline-offset-4 hover:opacity-80"
                  >
                    {children}
                  </a>
                ),
                strong: ({ children }) => (
                  <strong className="font-semibold text-white">
                    {children}
                  </strong>
                ),
                code: ({ className, children }) => {
                  const isBlock = Boolean(className);
                  if (isBlock) {
                    return (
                      <code className="font-mono text-[13px] text-[#eee]">
                        {children}
                      </code>
                    );
                  }
                  return (
                    <code className="font-mono text-[13.5px] bg-[#161616] text-white px-1.5 py-0.5 rounded-md border border-[#2a2a2a]">
                      {children}
                    </code>
                  );
                },
                pre: ({ children }) => (
                  <pre className="bg-[#0a0a0a] border border-[#2a2a2a] rounded-[18px] p-4 sm:p-5 overflow-x-auto my-6">
                    {children}
                  </pre>
                ),
                hr: () => <hr className="border-[#2a2a2a] my-8" />,
              }}
            >
              {activeDescription}
            </ReactMarkdown>
          </div>
        </div>

        {/* Right Column: Featured Image */}
        {image && (
          <div className="order-1 lg:order-2 lg:sticky lg:top-8">
            <div className="rounded-[28px] overflow-hidden border border-[#2a2a2a] bg-[#0a0a0a]">
              <img
                src={image}
                alt={activeTitle || "Blog cover"}
                className="w-full h-auto block"
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
