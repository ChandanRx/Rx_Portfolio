import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Code2,
  Github,
  Layers,
  User,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { projectsData, getProjectBySlug } from '@/lib/projectsData'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    return {
      title: 'Project Not Found | Chandan Pargi',
    }
  }

  return {
    title: `${project.name} | Chandan Pargi`,
    description: project.description,
  }
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }))
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const hasLiveLink = Boolean(project.link && project.link !== '/')
  const relatedProjects = projectsData
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3)

  return (
    <section className="min-h-screen py-12 md:py-20 text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Back Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors group"
          >
            <ArrowLeft
              size={16}
              className="transition-transform group-hover:-translate-x-1"
            />
            Back to All Projects
          </Link>
        </div>

        {/* Hero Poster with Overlapping Title & Actions */}
        <div className="relative w-full min-h-[380px] sm:min-h-[450px] rounded-2xl overflow-hidden border border-border/80 shadow-2xl mb-12 flex items-end bg-[#fefbac] dark:bg-[#121212] bg-[url('/work/project-bg-light.png')] dark:bg-[url('/work/project-bg-dark.png')] bg-cover bg-center">
          {/* Project Screenshot */}
          <div className="absolute inset-0 flex items-center justify-center sm:justify-end sm:pr-10 pt-6 pointer-events-none">
            <Image
              src={project.image}
              alt={project.name}
              width={480}
              height={400}
              priority
              className="object-contain max-h-[92%] w-auto drop-shadow-2xl opacity-95"
            />
          </div>

          {/* Gradient Scrim for Crisp Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/20 sm:bg-gradient-to-r sm:from-black/95 sm:via-black/75 sm:to-black/20" />

          {/* Overlapping Title, Meta & Action Buttons */}
          <header className="relative z-10 w-full p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge className="uppercase text-xs font-semibold">
                {project.category}
              </Badge>
              {project.year && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-200 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm">
                  <Calendar size={13} className="text-primary" />
                  {project.year}
                </span>
              )}
              {project.role && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-200 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm">
                  <User size={13} className="text-primary" />
                  {project.role}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white mb-4 max-w-3xl">
              {project.name}
            </h1>

            <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl mb-6">
              {project.description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              {hasLiveLink && (
                <Link
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-black font-semibold text-sm hover:opacity-90 transition-opacity shadow-md"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={16} />
                </Link>
              )}

              {project.github && (
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium text-sm backdrop-blur-sm transition-colors"
                >
                  <Github size={16} />
                  <span>Source Code</span>
                </Link>
              )}
            </div>
          </header>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Left: Overview & Highlights */}
          <div className="md:col-span-2 space-y-8">
            <div className="rounded-2xl border border-border bg-card/40 dark:bg-[#121212] p-6 sm:p-8">
              <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
                <Layers size={18} className="text-primary" />
                Project Overview
              </h2>
              <p className="text-muted-foreground leading-relaxed text-base">
                {project.longDescription || project.description}
              </p>
            </div>

            {project.highlights?.length > 0 && (
              <div className="rounded-2xl border border-border bg-card/40 dark:bg-[#121212] p-6 sm:p-8">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-primary" />
                  Key Features & Highlights
                </h2>
                <ul className="space-y-3">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-muted-foreground text-sm sm:text-base"
                    >
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right: Tech Stack Sidebar */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-card/40 dark:bg-[#121212] p-6">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Code2 size={18} className="text-primary" />
                Tech Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {(project.techStack || []).map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-muted dark:bg-white/5 border border-border text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-[#fefbac]/60 dark:bg-[#121212] p-6">
              <h3 className="font-bold text-base mb-2">
                Interested in something similar?
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Let&apos;s discuss your product idea, architecture, or frontend needs.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center w-full px-4 py-2.5 rounded-full bg-primary text-black font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>

        {/* More Projects */}
        <div className="pt-10 border-t border-border">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">More Projects</h2>
            <Link
              href="/projects"
              className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              View All <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group rounded-xl border border-border bg-card/30 dark:bg-[#121212] p-4 hover:border-primary/60 transition-all"
              >
                <div className="text-[11px] font-semibold uppercase text-primary mb-1">
                  {item.category}
                </div>
                <div className="font-bold text-base mb-1 group-hover:text-primary transition-colors">
                  {item.name}
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
