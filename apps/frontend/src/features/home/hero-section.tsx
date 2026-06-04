import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { Badge } from '@/components/ui/badge'

function HeroBg() {
  return (
    <>
      <div className="absolute right-[-8rem] top-[-12rem] size-[36rem] rounded-full bg-primary/[0.08] blur-3xl" />
      <div className="absolute bottom-[-10rem] left-[-8rem] size-[28rem] rounded-full bg-amber-300/[0.09] blur-3xl" />
      <div className="absolute left-[38%] top-[18%] size-48 rounded-full bg-sky-300/[0.08] blur-3xl" />
      <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_center,rgba(148,163,184,.32)_1px,transparent_1px)] [background-size:22px_22px]" />
    </>
  )
}

interface HeroSectionProps {
  companyName: string
  companyNameEn: string
  shortDesc: string
}

export function HeroSection({ companyName, companyNameEn, shortDesc }: HeroSectionProps) {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
      <HeroBg />

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="secondary" className="mb-6 text-[11px] font-medium tracking-wide uppercase">
            独立开发工作室
          </Badge>

          <h1 className="text-[2.5rem] sm:text-5xl lg:text-6xl font-extrabold leading-[1.06] tracking-tight text-foreground">
            上海
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              影与达科技
            </span>
          </h1>

          <p className="mt-3 text-base sm:text-lg text-muted-foreground font-medium">
            {companyNameEn}
          </p>

          <p className="mt-6 max-w-xl mx-auto text-base sm:text-lg text-muted-foreground leading-relaxed">
            {shortDesc}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="inline-flex h-[46px] items-center justify-center rounded-xl bg-primary px-7 text-[15px] font-semibold text-primary-foreground shadow-[0_1px_3px_rgba(0,0,0,0.08),0_0_0_1px_rgba(255,255,255,0.06)_inset] hover:shadow-[0_3px_8px_rgba(0,0,0,0.14),0_0_0_1px_rgba(255,255,255,0.1)_inset] active:shadow-[0_1px_2px_rgba(0,0,0,0.1)] transition-all duration-200 active:scale-[0.97]"
          >
            查看作品
          </a>
          <a
            href="#contact"
            className="inline-flex h-[46px] items-center justify-center rounded-xl border border-border bg-transparent px-7 text-[15px] font-semibold text-foreground hover:bg-muted/60 hover:border-muted-foreground/30 active:bg-muted transition-all duration-200 active:scale-[0.97]"
          >
            联系我们
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
