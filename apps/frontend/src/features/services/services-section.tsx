import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import {
  Smartphone,
  Monitor,
  Rocket,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { Separator } from '@/components/ui/separator'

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
    <section id="services" className="px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28 lg:pb-36">
      <div className="max-w-6xl mx-auto">
        <Reveal delay={0.1}>
          <div>
            <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-3">
              我们能做什么
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight mb-10">
              服务
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent"> 能力</span>
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              {services.map((service) => {
                const IconComponent = service.iconName ? iconMap[service.iconName] : null
                return (
                  <div
                    key={service.title}
                    className="flex gap-4 rounded-lg bg-muted/30 p-4 transition-colors duration-200 hover:bg-muted/50"
                  >
                    {IconComponent && (
                      <div className="shrink-0 flex size-10 items-center justify-center rounded-lg bg-primary/[0.06]">
                        <IconComponent className="size-5 text-primary" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-foreground">{service.title}</h3>
                      <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
