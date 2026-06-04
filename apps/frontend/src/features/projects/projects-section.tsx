import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { ExternalLink, Github } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import type { Project } from '@/lib/api'

function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface ProjectsSectionProps {
  projects: Project[]
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28 lg:pb-36">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div>
            <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-3">
              旗下作品
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight mb-10">
              我们的
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent"> 产品</span>
            </h2>

            <div className="grid lg:grid-cols-2 gap-8">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-2xl border border-border/60 bg-card shadow-[0_4px_32px_rgba(0,0,0,0.04)] p-8 flex flex-col"
                >
                  <div className="flex items-center gap-4 mb-5">
                    <div className="size-14 rounded-2xl bg-primary/[0.07] flex items-center justify-center shrink-0">
                      <span className="text-xl font-bold text-primary">
                        {project.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="text-base font-bold text-foreground">
                        {project.name} <span className="font-normal text-muted-foreground">{project.nameEn}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">{project.tagline}</div>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full bg-muted/40 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide mb-4">
                    {project.platform.join(' · ')}
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    {project.marketingUrl && (
                      <a
                        href={project.marketingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-medium text-muted-foreground hover:text-primary transition-colors"
                      >
                        Marketing URL ↗
                      </a>
                    )}
                    {project.supportUrl && (
                      <a
                        href={project.supportUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-medium text-muted-foreground hover:text-primary transition-colors"
                      >
                        Support URL ↗
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-medium text-muted-foreground hover:text-primary transition-colors"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
