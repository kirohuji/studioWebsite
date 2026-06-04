import { motion } from 'motion/react'
import { FlickeringGrid } from '@/components/ui/flickering-grid'
import { GridPattern } from '@/components/ui/grid-pattern'

interface HeroSectionProps {
  companyName: string
  companyNameEn: string
  shortDesc: string
}

export function HeroSection({ companyName, companyNameEn, shortDesc }: HeroSectionProps) {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-44 lg:pb-36 overflow-hidden">
      {/* Flickering grid — subtle tech texture */}
      <FlickeringGrid
        squareSize={3}
        gridGap={8}
        color="#002E5F"
        maxOpacity={0.06}
        className="absolute inset-0 size-full"
      />

      {/* Grid pattern overlay */}
      <GridPattern
        width={50}
        height={50}
        className="absolute inset-0 opacity-[0.025] fill-primary/5 stroke-primary/5"
      />

      {/* Gradient orbs — very soft */}
      <div className="absolute right-[-8rem] top-[-10rem] size-[32rem] rounded-full bg-primary/[0.04] blur-3xl" />
      <div className="absolute bottom-[-12rem] left-[-8rem] size-[28rem] rounded-full bg-amber-300/[0.04] blur-3xl" />

      <div className="relative max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Floating pill badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-white/70 backdrop-blur-sm px-4 py-1.5 mb-8 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            独立开发工作室
          </div>

          <h1 className="text-[2.6rem] sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight">
            <span className="text-foreground">上海</span>
            <span className="text-primary ml-2">影与达科技</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-muted-foreground font-medium tracking-tight">
            {companyNameEn}
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed">
            {shortDesc}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 active:scale-[0.97] transition-all"
          >
            查看作品
          </a>
          <a
            href="#contact"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-background/80 backdrop-blur-sm px-7 text-sm font-semibold text-foreground hover:bg-accent active:scale-[0.97] transition-all"
          >
            联系我们
          </a>
        </motion.div>
      </div>
    </section>
  )
}
