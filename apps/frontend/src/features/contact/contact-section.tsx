import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { Building2, MapPin, Mail } from 'lucide-react'
import { MagicCard } from '@/components/ui/magic-card'
import { NoiseTexture } from '@/components/ui/noise-texture'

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

interface ContactSectionProps {
  companyName: string
  address: string
  email: string
}

export function ContactSection({ companyName, address, email }: ContactSectionProps) {
  return (
    <section id="contact" className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-28 overflow-hidden">
      <NoiseTexture frequency={0.7} octaves={3} slope={0.1} noiseOpacity={0.2} className="opacity-[0.015]" />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.01] via-transparent to-primary/[0.02]" />
      <div className="max-w-6xl mx-auto relative">
        <Reveal delay={0.2}>
          <div className="text-center mb-14">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-3">
              取得联系
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              联系<span className="text-primary"> 我们</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
            {[
              { icon: Building2, label: '公司名称', value: companyName, href: null },
              { icon: MapPin, label: '公司地址', value: address, href: null },
              { icon: Mail, label: '电子邮箱', value: email, href: `mailto:${email}` },
            ].map(({ icon: Icon, label, value, href }) => (
              <MagicCard
                key={label}
                mode="orb"
                glowFrom="#002E5F"
                glowTo="#4A90D9"
                glowSize={240}
                glowBlur={30}
                glowOpacity={0.07}
                className="flex gap-4 p-5 cursor-default rounded-xl border border-border/50"
              >
                <div className="shrink-0 flex size-10 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="size-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="mt-0.5 block text-sm font-semibold text-foreground hover:text-primary transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm font-semibold text-foreground">{value}</p>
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
