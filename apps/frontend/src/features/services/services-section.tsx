import {
  Smartphone,
  Monitor,
  Rocket,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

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
    <section id="services" className="py-20 md:py-28 bg-primary/5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            服务 <span className="text-primary">能力</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            我们能做什么
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const IconComponent = service.iconName ? iconMap[service.iconName] : null
            return (
              <div
                key={service.title}
                className="group rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-md hover:-translate-y-1"
              >
                {IconComponent && (
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <IconComponent className="h-6 w-6" />
                  </div>
                )}
                <h3 className="font-display text-lg font-bold">{service.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
