import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { User } from 'lucide-react'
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

export function AboutSection() {
  return (
    <section id="about" className="px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28 lg:pb-36">
      <div className="max-w-6xl mx-auto">
        <Reveal delay={0.2}>
          <div>
            <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-3">
              团队成员
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight mb-10">
              关于
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent"> 我</span>
            </h2>

            <div className="max-w-md">
              <div className="rounded-2xl border border-border/60 bg-card shadow-[0_4px_32px_rgba(0,0,0,0.04)] p-6 flex items-start gap-5">
                <div className="size-16 rounded-full bg-primary/[0.08] flex items-center justify-center shrink-0">
                  <User className="size-7 text-primary" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-foreground">郑勇达</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">创始人 &amp; 全栈开发</p>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    独立开发者，负责产品设计、前后端开发与项目交付。
                    热爱用技术将创意变成可用的产品，享受从 0 到 1 的创造过程。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
