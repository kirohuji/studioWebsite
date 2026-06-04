import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { ExternalLink, Github } from 'lucide-react'
import { MagicCard } from '@/components/ui/magic-card'
import { NoiseTexture } from '@/components/ui/noise-texture'
import type { Project } from '@/lib/api'

function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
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
    <section id="projects" className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-28 overflow-hidden">
      <NoiseTexture frequency={0.6} octaves={3} slope={0.08} noiseOpacity={0.15} className="opacity-[0.012]" />
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center mb-14">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-3">
              旗下作品
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              我们的<span className="text-primary"> 产品</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {projects.map((project) => (
              <MagicCard
                key={project.id}
                mode="gradient"
                gradientSize={280}
                gradientColor="hsl(212, 100%, 18.6%)"
                gradientOpacity={0.04}
                className="p-6 sm:p-8 flex flex-col cursor-default rounded-xl border border-border/50"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="size-12 rounded-xl bg-primary/[0.08] flex items-center justify-center shrink-0 text-lg font-bold text-primary">
                    {project.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold">
                      {project.name}
                      <span className="ml-1.5 text-sm font-normal text-muted-foreground">{project.nameEn}</span>
                    </h3>
                    <p className="text-sm text-primary mt-0.5">{project.tagline}</p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full bg-muted/50 px-2.5 py-0.5 text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="text-xs text-muted-foreground mb-4">
                  {project.platform.join(' · ')}
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                  {project.marketingUrl && (
                    <a href={project.marketingUrl} target="_blank" rel="noopener noreferrer"
                       className="text-primary hover:text-primary/80 transition-colors">
                      Marketing ↗
                    </a>
                  )}
                  {project.supportUrl && (
                    <a href={project.supportUrl} target="_blank" rel="noopener noreferrer"
                       className="text-primary hover:text-primary/80 transition-colors">
                      Support ↗
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                       className="text-muted-foreground hover:text-foreground transition-colors">
                      GitHub ↗
                    </a>
                  )}
                </div>
              </MagicCard>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
