import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { Building2, MapPin, Mail } from 'lucide-react'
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

interface ContactSectionProps {
  companyName: string
  address: string
  email: string
}

export function ContactSection({ companyName, address, email }: ContactSectionProps) {
  return (
    <section id="contact" className="px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28 lg:pb-36">
      <div className="max-w-6xl mx-auto">
        <Reveal delay={0.2}>
          <div>
            <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-3">
              取得联系
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight mb-10">
              联系
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent"> 我们</span>
            </h2>

            <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
              {[
                { icon: Building2, label: '公司名称', value: companyName, href: null },
                { icon: MapPin, label: '公司地址', value: address, href: null },
                { icon: Mail, label: '电子邮箱', value: email, href: `mailto:${email}` },
              ].map(({ icon: Icon, label, value, href }) => (
                <div
                  key={label}
                  className="flex gap-4 rounded-lg bg-muted/30 p-4 transition-colors duration-200 hover:bg-muted/50"
                >
                  <div className="shrink-0 flex size-10 items-center justify-center rounded-lg bg-primary/[0.06]">
                    <Icon className="size-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="mt-0.5 block text-sm font-semibold text-foreground hover:text-primary transition-colors truncate"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm font-semibold text-foreground">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
