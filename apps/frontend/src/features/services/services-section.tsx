import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import {
  Smartphone,
  Monitor,
  Rocket,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { MagicCard } from '@/components/ui/magic-card'
import { GridPattern } from '@/components/ui/grid-pattern'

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

interface ServiceItem {
  title: string
  description: string
  iconName: string | null
}

const iconMap: Record<string, LucideIcon> = {
  Smartphone,
  Monitor,
  Rocket,
  Wrench,
}

interface ServicesSectionProps {
  services: ServiceItem[]
}

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section id="services" className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-28 overflow-hidden">
      <GridPattern width={40} height={40} className="absolute inset-0 opacity-[0.025] fill-primary/5 stroke-primary/5" />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.02] via-transparent to-primary/[0.02]" />
      <div className="max-w-6xl mx-auto relative">
        <Reveal delay={0.1}>
          <div className="text-center mb-14">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-3">
              我们能做什么
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              服务<span className="text-primary"> 能力</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {services.map((service) => {
              const IconComponent = service.iconName ? iconMap[service.iconName] : null
              return (
                <MagicCard
                  key={service.title}
                  mode="orb"
                  glowFrom="#002E5F"
                  glowTo="#4A90D9"
                  glowSize={280}
                  glowBlur={35}
                  glowOpacity={0.08}
                  className="flex gap-4 p-5 cursor-default rounded-xl border border-border/50"
                >
                  {IconComponent && (
                    <div className="shrink-0 flex size-11 items-center justify-center rounded-lg bg-primary/10">
                      <IconComponent className="size-5 text-primary" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold">{service.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                  </div>
                </MagicCard>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
