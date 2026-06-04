import { FC } from 'react'

interface TeamMember {
  name: string
  role: string
  description: string
}

const founder: TeamMember = {
  name: '郑勇达',
  role: '创始人 & 全栈开发',
  description:
    '独立开发者，负责产品设计、前后端开发与项目交付。热爱用技术将创意变成可用的产品，享受从 0 到 1 的创造过程。',
}

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            关于 <span className="text-primary">我</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            团队成员
          </p>
        </div>

        <div className="mx-auto max-w-lg">
          <div className="rounded-2xl border border-border bg-card p-8 text-center transition-all hover:shadow-md">
            {/* Avatar placeholder */}
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-3xl font-bold text-primary">
              {founder.name.charAt(0)}
            </div>
            <h3 className="font-display text-xl font-bold">{founder.name}</h3>
            <p className="mt-1 text-sm font-medium text-primary">{founder.role}</p>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              {founder.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
