"use client";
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
  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,360px),1fr))] gap-6">
        {blogs.map((item, idx) => {
          const title = item.titleE || item.title || item.titleB;
          const href = item._id ? `/blogs/${item._id}` : "/blogs";

          return (
            <motion.div
              key={item._id || idx}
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
                  className="w-full aspect-[16/8] object-cover rounded-[18px] grayscale group-hover:grayscale-0 transition-[filter] duration-300"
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
