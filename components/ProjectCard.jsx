import React from 'react'
import Image from 'next/image'
import { Card, CardHeader } from './ui/card'
import { Badge } from './ui/badge'
import { ArrowUpRight, Github, Link2Icon } from 'lucide-react'
import Link from 'next/link'

const ProjectCard = ({ projects }) => {
  const detailsHref = `/projects/${projects.slug}`
  const hasLiveLink = Boolean(projects.link && projects.link !== '/')
  const techStack = projects.techStack || []
  const topHighlight = projects.highlights?.[0]

  return (
    <Card className="bg-white dark:bg-background group overflow-hidden relative p-0 flex flex-col h-full border border-border/80 hover:border-primary/50 hover:shadow-2xl transition-all duration-300">
      <CardHeader className="p-0">
        <div className="relative w-full h-[280px] flex justify-center items-end bg-[#fefbac] dark:bg-[#121212] xl:bg-[url('/work/project-bg-light.png')] dark:xl:bg-[url('/work/project-bg-dark.png')] xl:bg-[110%] xl:bg-no-repeat overflow-hidden">
          <Badge className="uppercase text-xs font-semibold absolute top-4 left-4 z-10 shadow-sm">
            {projects.category}
          </Badge>

          {projects.year && (
            <span className="absolute top-4 right-4 z-10 text-[11px] font-mono px-2 py-0.5 rounded-full bg-black/60 text-white backdrop-blur-sm">
              {projects.year}
            </span>
          )}

          <Image
            className="absolute bottom-0 shadow-2xl transition-transform duration-500 group-hover:scale-105"
            src={projects.image}
            width={247}
            height={250}
            alt={projects.name}
            priority
          />

          {/* Hover Details Overlay */}
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/95 via-black/85 to-black/65 backdrop-blur-[3px] p-5 flex flex-col justify-end opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            {topHighlight && (
              <p className="text-xs text-gray-200 leading-relaxed mb-3 line-clamp-2">
                <span className="text-primary font-semibold">Highlight: </span>
                {topHighlight}
              </p>
            )}

            {techStack.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-4">
                {techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white/10 text-amber-200 border border-white/15"
                  >
                    {tech}
                  </span>
                ))}
                {techStack.length > 4 && (
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-primary/20 text-primary border border-primary/30">
                    +{techStack.length - 4} more
                  </span>
                )}
              </div>
            )}

            <div className="flex items-center justify-between gap-2">
              <Link
                href={detailsHref}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-black text-xs font-bold hover:opacity-90 transition-opacity shadow-md"
              >
                <span>More Details</span>
                <ArrowUpRight size={14} />
              </Link>

              <div className="flex items-center gap-2">
                {projects.github && (
                  <Link
                    href={projects.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${projects.name} GitHub repository`}
                    className="bg-white/15 hover:bg-primary hover:text-black text-white w-9 h-9 rounded-full flex justify-center items-center transition-colors border border-white/20"
                  >
                    <Github size={16} />
                  </Link>
                )}

                {hasLiveLink && (
                  <Link
                    href={projects.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${projects.name} live demo`}
                    className="bg-white/15 hover:bg-primary hover:text-black text-white w-9 h-9 rounded-full flex justify-center items-center transition-colors border border-white/20"
                  >
                    <Link2Icon size={16} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardHeader>

      <div className="px-6 py-5 flex flex-col justify-between flex-grow">
        <Link href={detailsHref} className="inline-block">
          <h4 className="text-xl font-bold group-hover:text-primary transition-colors">
            {projects.name}
          </h4>
        </Link>

        <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs">
          <span className="text-muted-foreground font-medium">
            {projects.role || 'Developer'}
          </span>
          <Link
            href={detailsHref}
            className="inline-flex items-center gap-1 font-semibold text-foreground hover:text-primary transition-colors"
          >
            <span>View Details</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </Card>
  )
}

export default ProjectCard
