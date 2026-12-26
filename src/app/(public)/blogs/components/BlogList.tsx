"use client";

import { useState } from "react";
import Link from "next/link";
import { BlogItem } from "@/sections/blog/BlogCards";

interface BlogListProps {
  blogs: BlogItem[];
}

export default function BlogList({ blogs }: BlogListProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const POSTS_PER_PAGE = 6;

  const totalPages = Math.ceil((blogs?.length || 0) / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const currentBlogs = (blogs || []).slice(
    startIndex,
    startIndex + POSTS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,360px),1fr))] gap-6">
        {currentBlogs.map((item, idx) => {
          const title = item.titleE || item.title || item.titleB;
          const href = item._id ? `/blogs/${item._id}` : "/blogs";

          return (
            <Link
              key={item._id || idx}
              href={href}
              className="flex flex-col h-full p-3 rounded-[28px] bg-white text-black font-bricolage font-semibold text-[19px] md:text-[21px] leading-[1.3] hover:-translate-y-1.5 transition-transform duration-300 group will-change-transform"
            >
              <img
                src={item.image}
                alt={title}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/8] object-cover rounded-[18px] grayscale group-hover:grayscale-0 transition-[filter] duration-300"
              />
              <span className="py-[18px] px-2.5 flex-1">{title}</span>
              <span className="border-t border-[#ddd] pt-3.5 pb-1 px-2.5 font-instrument font-semibold text-sm">
                Read article &nbsp;↗
              </span>
            </Link>
          );
        })}
      </div>

      {totalPages > 1 && (
        <div className="flex flex-wrap justify-center items-center gap-2 mt-12">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="border border-[#333] rounded-full px-5 py-2 text-sm font-semibold text-white hover:bg-white hover:text-black transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`w-10 h-10 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                currentPage === page
                  ? "bg-white text-black"
                  : "border border-[#333] text-white hover:bg-white hover:text-black"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="border border-[#333] rounded-full px-5 py-2 text-sm font-semibold text-white hover:bg-white hover:text-black transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}
