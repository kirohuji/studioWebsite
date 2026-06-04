import { Mail, MapPin, Building2 } from 'lucide-react'

interface ContactSectionProps {
  companyName: string
  address: string
  email: string
}

export function ContactSection({ companyName, address, email }: ContactSectionProps) {
  return (
    <section id="contact" className="py-20 md:py-28 bg-primary/5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            联系 <span className="text-primary">我们</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            取得联系
          </p>
        </div>

        <div className="mx-auto max-w-lg space-y-6">
          <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-md">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">公司名称</p>
              <p className="mt-1 font-medium">{companyName}</p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-md">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">公司地址</p>
              <p className="mt-1 font-medium">{address}</p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-md">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">电子邮箱</p>
              <a
                href={`mailto:${email}`}
                className="mt-1 block font-medium text-primary hover:text-primary/80 transition-colors"
              >
                {email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
