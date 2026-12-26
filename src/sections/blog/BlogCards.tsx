"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export interface BlogItem {
  _id?: string;
  titleE: string;
  titleB: string;
  title?: string;
  image: string;
  descriptionBangla?: string;
  descriptionEnglish?: string;
}

export default function BlogCards({ blogs }: { blogs: BlogItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-idx"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0.1 }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [blogs]);

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,360px),1fr))] gap-6">
        {blogs.map((item, idx) => {
          const title = item.titleE || item.title || item.titleB;
          const href = item._id ? `/blogs/${item._id}` : "/blogs";
          const isActive = activeIndex === idx;

          return (
            <motion.div
              key={item._id || idx}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              data-idx={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35 }}
            >
              <Link
                href={href}
                className="flex flex-col h-full p-3 rounded-[28px] bg-white text-black font-bricolage font-semibold text-[19px] md:text-[21px] leading-[1.3] hover:-translate-y-1.5 transition-transform duration-300 group will-change-transform"
              >
                <img
                  src={item.image}
                  alt={title}
                  loading="lazy"
                  decoding="async"
                  className={`w-full aspect-[16/8] object-cover rounded-[18px] transition-[filter] duration-300 ${
                    isActive
                      ? "grayscale-0 lg:grayscale lg:group-hover:grayscale-0"
                      : "grayscale group-hover:grayscale-0"
                  }`}
                />
                <span className="py-[18px] px-2.5 flex-1">{title}</span>
                <span className="border-t border-[#ddd] pt-3.5 pb-1 px-2.5 font-instrument font-semibold text-sm">
                  Read article &nbsp;↗
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <Link
        href="/blogs"
        className="inline-block border border-white text-white rounded-full px-[26px] py-3 mt-7 text-[15px] font-semibold hover:bg-white hover:text-black hover:-translate-y-0.5 transition-all duration-250"
      >
        See All Blogs
      </Link>
    </>
  );
}
