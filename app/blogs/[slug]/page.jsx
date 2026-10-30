import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Clock, Calendar, Sparkles } from "lucide-react"
import { getBlogBySlug, blogsData } from "@/lib/blogsData"
import ArticleAiDesign from "@/components/blog/ArticleAiDesign"
import ArticleAiFrontend from "@/components/blog/ArticleAiFrontend"
import ArticleSkillsTomorrow from "@/components/blog/ArticleSkillsTomorrow"

export async function generateMetadata({ params }) {
  const { slug } = await params
  const blog = getBlogBySlug(slug)

  if (!blog) {
    return {
      title: "Blog Not Found | Chandan Pargi",
    }
  }

  return {
    title: `${blog.title} | Chandan Pargi`,
    description: blog.description,
  }
}

export async function generateStaticParams() {
  return blogsData.map((blog) => ({
    slug: blog.slug,
  }))
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params
  const blog = getBlogBySlug(slug)

  if (!blog) {
    notFound()
  }

  return (
    <article className="min-h-screen py-12 md:py-20 text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/#blogs"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors group"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
            Back to Home
          </Link>
        </div>

        {/* Header Section */}
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary mb-4 border border-primary/20">
            <Sparkles size={14} />
            {blog.category}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-6 text-foreground">
            {blog.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-border text-sm text-muted-foreground">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-primary/40 shadow-sm shrink-0">
                <Image
                  src="/profile.jpg"
                  alt="Chandan Pargi"
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>
              <div>
                <div className="font-semibold text-foreground">Chandan Pargi</div>
                <div className="text-xs text-muted-foreground">{blog.author?.role || "MERN Stack Developer"}</div>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-1.5">
                <Calendar size={15} className="text-primary" />
                <span>{blog.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock size={15} className="text-primary" />
                <span>{blog.readTime}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Featured Cover Image */}
        <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-border/80 shadow-2xl mb-12">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Lead Excerpt */}
        {blog.excerpt && (
          <p className="text-lg md:text-xl font-medium italic leading-relaxed text-foreground/90 mb-10">
            &ldquo;{blog.excerpt}&rdquo;
          </p>
        )}

        {/* Dynamic Article Content */}
        {slug === "if-ai-can-build-your-frontend-what-makes-you-valuable" ? (
          <ArticleAiFrontend />
        ) : slug === "when-ai-builds-everything-design-makes-it-different" ? (
          <ArticleAiDesign />
        ) : slug === "your-current-skills-might-not-be-enough-for-tomorrow" ? (
          <ArticleSkillsTomorrow />
        ) : (
          <div className="space-y-4">
            <p className="text-lg leading-relaxed">{blog.description}</p>
          </div>
        )}

        {/* Footer / Author Callout */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary shadow-md shrink-0">
              <Image
                src="/profile.jpg"
                alt="Chandan Pargi"
                fill
                className="object-cover object-top"
              />
            </div>
            <div>
              <div className="font-bold text-lg text-foreground">Written by Chandan Pargi</div>
              <div className="text-sm text-muted-foreground">{blog.author?.role || "MERN Stack Developer & Software Engineer"}</div>
            </div>
          </div>

          <div className="flex gap-3">
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-full bg-primary text-black font-semibold hover:opacity-90 transition-opacity text-sm shadow-md"
            >
              Let&apos;s Connect
            </Link>
            <Link
              href="/#blogs"
              className="px-5 py-2.5 rounded-full bg-muted dark:bg-[#161616] border border-border text-foreground font-medium hover:bg-border transition-colors text-sm"
            >
              All Blogs
            </Link>
          </div>
        </div>

      </div>
    </article>
  )
}
