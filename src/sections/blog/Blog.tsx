import BlogCards from "./BlogCards";
import { getBlogs } from "@/data/blogsData";

export default async function Blog() {
  const blogs = await getBlogs();

  return (
    <section
      id="blog"
      className="bg-black text-white py-[70px] md:py-[100px] px-[6vw] xl:px-[max(6vw,calc(50vw-620px))]"
    >
      <header className="mb-8">
        <h2 className="font-bricolage font-extrabold text-[clamp(32px,4.4vw,60px)] leading-none tracking-[-0.03em]">
          Featured Blogs
        </h2>
        <p className="opacity-65 max-w-[520px] text-lg mt-2">
          Read my latest articles, web development insights, and technical
          guides.
        </p>
      </header>
      <BlogCards blogs={blogs?.slice(0, 6) || []} />
    </section>
  );
}
