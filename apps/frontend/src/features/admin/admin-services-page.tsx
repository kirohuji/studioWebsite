import { Pencil, Smartphone, Monitor, Rocket, Wrench, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Service } from '@/lib/api'

const iconMap: Record<string, LucideIcon> = {
  Smartphone, Monitor, Rocket, Wrench,
}

const defaultServices: Service[] = [
  { id: 1, title: '移动端开发', description: 'iOS / Android 原生与跨平台（Capacitor、React Native）App 开发，覆盖从 UI 设计到 App Store / Google Play 上架全流程。', iconName: 'Smartphone', sortOrder: 1 },
  { id: 2, title: 'PC 端 & Web 开发', description: 'React / Vue 技术栈的 Web 应用与桌面端开发，支持管理后台、数据看板、SaaS 平台等企业级项目。', iconName: 'Monitor', sortOrder: 2 },
  { id: 3, title: '从 0 到部署上线', description: '需求梳理 → 原型设计 → 前后端开发 → 服务器部署 → 运维监控，一站式承包，客户只需确认需求与验收。', iconName: 'Rocket', sortOrder: 3 },
  { id: 4, title: '技术咨询与维护', description: '现有项目技术评估、架构优化、Bug 修复与长期维护，帮助客户以最低成本保持产品健康迭代。', iconName: 'Wrench', sortOrder: 4 },
]

export function AdminServicesPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight">服务管理</h1>
          <p className="text-sm text-muted-foreground mt-1">管理服务能力展示</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {defaultServices.map((service) => {
          const Icon = service.iconName ? iconMap[service.iconName] : null
          return (
            <Card key={service.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {Icon && (
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/[0.06]">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                    )}
                    <CardTitle>{service.title}</CardTitle>
                  </div>
                  <Button variant="ghost" size="icon-sm">
                    <Pencil className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
