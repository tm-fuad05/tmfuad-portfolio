import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/layout/Navbar";
import Footer from "@/layout/Footer";
import { ArrowLeft } from "lucide-react";
import BlogContent from "./BlogContent";
import BlogCards from "@/sections/blog/BlogCards";
import { getBlogBySlug, getBlogs } from "@/data/blogsData";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    return { title: "Blog Not Found" };
  }

  return {
    title: blog.titleE,
    description: blog.titleE,
  };
}

export default async function BlogDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const blogs = await getBlogs();
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const otherBlogs = blogs.filter((b) => b.slug !== slug).slice(0, 3);
  const formattedDate = blog.createdAt
    ? new Date(blog.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "Featured Article";

  return (
    <main className="min-h-screen bg-black text-white flex flex-col justify-between">
      <Navbar />

      <div className="flex-1 pt-10 md:pt-16 pb-20 px-[6vw] xl:px-[max(6vw,calc(50vw-620px))]">
        <article className="w-full font-hind">
          <div className="mb-8">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 border border-[#333] rounded-full px-5 py-2 text-sm font-semibold text-white hover:bg-white hover:text-black transition-all duration-250 group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to all articles</span>
            </Link>
          </div>

          <BlogContent
            title={blog.title}
            titleB={blog.titleB}
            titleE={blog.titleE}
            image={blog.image}
            descriptionB={blog.descriptionBangla}
            descriptionE={blog.descriptionEnglish}
            dateLabel={formattedDate}
          />
        </article>

        {otherBlogs.length > 0 && (
          <section className="mt-20 pt-14 border-t border-[#222]">
            <h2 className="font-bricolage font-extrabold text-[clamp(26px,3.5vw,42px)] leading-none tracking-[-0.03em] mb-8">
              More Articles
            </h2>
            <BlogCards blogs={otherBlogs} />
          </section>
        )}
      </div>

      <Footer />
    </main>
  );
}
