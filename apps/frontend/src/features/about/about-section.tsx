import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { User } from 'lucide-react'
import { MagicCard } from '@/components/ui/magic-card'
import { DotPattern } from '@/components/ui/dot-pattern'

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

export function AboutSection() {
  return (
    <section id="about" className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-28 overflow-hidden">
      <DotPattern width={16} height={16} cx={1} cy={1} cr={1} className="absolute inset-0 opacity-[0.04] [mask-image:radial-gradient(600px_circle_at_center,white,transparent)]" />
      <div className="max-w-6xl mx-auto relative">
        <Reveal delay={0.2}>
          <div className="text-center mb-14">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-3">
              团队成员
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              关于<span className="text-primary"> 我</span>
            </h2>
          </div>

          <div className="max-w-lg mx-auto">
            <MagicCard
              mode="gradient"
              gradientSize={350}
              gradientColor="hsl(212, 100%, 18.6%)"
              gradientOpacity={0.04}
              className="p-6 sm:p-8 flex items-start gap-5 cursor-default rounded-xl border border-border/50"
            >
              <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <User className="size-6 text-primary" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-semibold">郑勇达</h3>
                <p className="text-sm text-muted-foreground mt-0.5">创始人 &amp; 全栈开发</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  独立开发者，负责产品设计、前后端开发与项目交付。
                  热爱用技术将创意变成可用的产品，享受从 0 到 1 的创造过程。
                </p>
              </div>
            </MagicCard>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
