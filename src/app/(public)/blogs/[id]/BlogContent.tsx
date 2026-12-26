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
}: {
  title?: string;
  titleB?: string;
  titleE?: string;
  image?: string;
  descriptionB?: string;
  descriptionE?: string;
}) {
  const [language, setLanguage] = useState<"bangla" | "english">("english");

  const activeTitle =
    language === "bangla" ? titleB || title : titleE || title;
  const activeDescription =
    language === "bangla" ? descriptionB || "" : descriptionE || "";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-8 lg:gap-12 items-start">
      {/* Left Column: Language Switcher, Title & Content */}
      <div className="min-w-0 order-2 lg:order-1">
        <div className="inline-flex items-center border border-[#333] rounded-full p-1 mb-6 bg-[#0a0a0a]">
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

        <h1 className="font-bricolage font-extrabold text-[clamp(28px,4vw,48px)] text-white leading-[1.12] tracking-[-0.03em] mb-8">
          {activeTitle}
        </h1>

        <div className="prose prose-invert prose-lg max-w-none text-[#ccc] leading-relaxed prose-headings:font-bricolage prose-headings:text-white prose-a:text-white prose-strong:text-white prose-code:text-white prose-pre:bg-[#0a0a0a] prose-pre:border prose-pre:border-[#2a2a2a] prose-pre:rounded-[18px]">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {activeDescription}
          </ReactMarkdown>
        </div>
      </div>

      {/* Right Column: Featured Image */}
      {image && (
        <div className="order-1 lg:order-2 lg:sticky lg:top-8">
          <div className="rounded-[28px] overflow-hidden border border-[#2a2a2a] bg-[#0a0a0a] group">
            <img
              src={image}
              alt={activeTitle || "Blog cover"}
              className="w-full aspect-[16/10] lg:aspect-[4/3] object-cover grayscale group-hover:grayscale-0 transition-[filter] duration-400"
            />
          </div>
        </div>
      )}
    </div>
  );
}
