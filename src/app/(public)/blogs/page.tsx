import Navbar from "@/layout/Navbar";
import Footer from "@/layout/Footer";
import BlogList from "./components/BlogList";
import { getBlogs } from "@/data/blogsData";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Blogs",
};

export default async function BlogPage() {
  const blogs = await getBlogs();

  return (
    <main className="min-h-screen bg-black text-white flex flex-col justify-between">
      <Navbar />

      <div className="flex-1 pt-12 md:pt-20 pb-20 px-[6vw] xl:px-[max(6vw,calc(50vw-620px))]">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-[#333] rounded-full px-5 py-2 text-sm font-semibold text-white hover:bg-white hover:text-black transition-all duration-250 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Home</span>
          </Link>
        </div>

        <header className="mb-10">
          <h1 className="font-bricolage font-extrabold text-[clamp(36px,5vw,68px)] leading-none tracking-[-0.03em]">
            Blogs
          </h1>
          <p className="opacity-65 max-w-[520px] text-lg mt-2">
            {blogs.length} articles on web development, architecture, and modern
            engineering.
          </p>
        </header>

        <BlogList blogs={blogs} />
      </div>

      <Footer />
    </main>
  );
}
