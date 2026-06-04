import { User, Pencil } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const team = [
  {
    name: '郑勇达',
    role: '创始人 & 全栈开发',
    description: '独立开发者，负责产品设计、前后端开发与项目交付。热爱用技术将创意变成可用的产品，享受从 0 到 1 的创造过程。',
  },
]

export function AdminTeamPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight">团队成员</h1>
          <p className="text-sm text-muted-foreground mt-1">管理团队成员信息</p>
        </div>
        <Button size="sm" className="gap-1.5">
          <User className="h-4 w-4" />
          添加成员
        </Button>
      </div>

      <div className="space-y-4">
        {team.map((member) => (
          <Card key={member.name}>
            <CardContent className="pt-5">
              <div className="flex items-start gap-4">
                <div className="size-12 rounded-full bg-primary/[0.08] flex items-center justify-center shrink-0">
                  <User className="size-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-foreground">{member.name}</h3>
                      <p className="text-xs text-muted-foreground">{member.role}</p>
                    </div>
                    <Button variant="ghost" size="icon-sm">
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
