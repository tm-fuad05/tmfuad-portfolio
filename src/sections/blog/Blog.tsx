import SectionTitle from "@/components/shared/SectionTitle";
import BlogCards from "./BlogCards";
import { getBlogs } from "@/data/blogsData";

export default async function Blog() {
  const blogs = await getBlogs();

  return (
    <section
      id="blog"
      className="bg-black text-white py-[70px] md:py-[100px] px-[6vw] xl:px-[max(6vw,calc(50vw-620px))]"
    >
      <SectionTitle
        title="Featured Blogs"
        subtitle="Read my latest articles, web development insights, and technical guides."
      />
      <BlogCards blogs={blogs?.slice(0, 6) || []} />
    </section>
  );
}
