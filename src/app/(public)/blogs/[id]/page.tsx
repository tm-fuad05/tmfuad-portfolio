import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/layout/Navbar";
import Footer from "@/layout/Footer";
import { ArrowLeft } from "lucide-react";
import BlogContent from "./BlogContent";
import { getBlogById, getBlogs } from "@/data/blogsData";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const blog = await getBlogById(id);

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
  params: Promise<{ id: string }>;
}) {
  const blogs = await getBlogs();
  const { id } = await params;
  const blog = await getBlogById(id);

  if (!blog) {
    notFound();
  }

  const otherBlogs = blogs.filter((b) => b._id !== id).slice(0, 3);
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

          <div className="border-y border-[#333] py-3.5 mb-8 flex flex-wrap items-center justify-between gap-4 text-sm text-[#aaa]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full overflow-hidden border border-[#444] shrink-0">
                <img
                  src="/images/aboutme.jpeg"
                  alt="Tanvir Mahmud Fuad"
                  className="w-full h-full object-cover object-top scale-125"
                />
              </div>
              <span className="font-semibold text-white">
                Tanvir Mahmud Fuad
              </span>
            </div>
            <span>{formattedDate}</span>
          </div>

          <BlogContent
            title={blog.title}
            titleB={blog.titleB}
            titleE={blog.titleE}
            image={blog.image}
            descriptionB={blog.descriptionBangla}
            descriptionE={blog.descriptionEnglish}
          />
        </article>

        {otherBlogs.length > 0 && (
          <section className="mt-20 pt-14 border-t border-[#222]">
            <h2 className="font-bricolage font-extrabold text-[clamp(26px,3.5vw,42px)] leading-none tracking-[-0.03em] mb-8">
              More Articles
            </h2>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-6">
              {otherBlogs.map((item) => {
                const title = item.titleE || item.title || item.titleB;
                return (
                  <Link
                    key={item._id}
                    href={`/blogs/${item._id}`}
                    className="flex flex-col h-full p-3 rounded-[28px] bg-white text-black font-bricolage font-semibold text-[19px] leading-[1.3] hover:-translate-y-1.5 transition-transform duration-300 group"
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
          </section>
        )}
      </div>

      <Footer />
    </main>
  );
}
