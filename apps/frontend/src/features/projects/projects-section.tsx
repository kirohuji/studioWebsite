import { useState, useEffect } from 'react'
import { ExternalLink, Github } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { Project } from '@/lib/api'

interface ProjectsSectionProps {
  projects: Project[]
}

const platformColors: Record<string, string> = {
  iOS: 'bg-slate-100 text-slate-700',
  Android: 'bg-green-100 text-green-700',
  Web: 'bg-blue-100 text-blue-700',
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            我们的 <span className="text-primary">产品</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            旗下作品
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative rounded-2xl border border-border bg-card p-6 sm:p-8 transition-all hover:shadow-md hover:border-primary/20"
            >
              <div className="flex items-start gap-4">
                {/* Logo */}
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-xl font-bold text-primary">
                  {project.name.charAt(0)}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-xl font-bold">
                    {project.name}
                    <span className="ml-2 text-base font-normal text-muted-foreground">
                      {project.nameEn}
                    </span>
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">
                    {project.tagline}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                {project.description}
              </p>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              {/* Platform badges */}
              <div className="mt-3 flex flex-wrap gap-2">
                {project.platform.map((p) => (
                  <span
                    key={p}
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${platformColors[p] || 'bg-slate-100 text-slate-700'}`}
                  >
                    {p}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="mt-6 flex flex-wrap gap-3">
                {project.marketingUrl && (
                  <a
                    href={project.marketingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Marketing URL
                  </a>
                )}
                {project.supportUrl && (
                  <a
                    href={project.supportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Support URL
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
