interface HeroSectionProps {
  companyName: string
  companyNameEn: string
  shortDesc: string
}

export function HeroSection({ companyName, companyNameEn, shortDesc }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-sm text-muted-foreground mb-8">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            独立开发工作室
          </div>

          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="text-primary">{companyName}</span>
          </h1>

          <p className="mt-4 text-lg text-muted-foreground font-medium">
            {companyNameEn}
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground leading-relaxed">
            {shortDesc}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
            >
              查看作品
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-white px-8 text-sm font-semibold text-foreground hover:bg-accent transition-colors"
            >
              联系我们
            </a>
          </div>
        </div>
      </div>

      {/* Decorative gradient */}
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
    </section>
  )
}
