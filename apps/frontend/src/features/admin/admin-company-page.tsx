import { useState, useEffect } from 'react'
import { Pencil, Building2, MapPin, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getCompany, type Company } from '@/lib/api'

export function AdminCompanyPage() {
  const [company, setCompany] = useState<Company | null>(null)

  useEffect(() => {
    getCompany().then(setCompany).catch(() => {})
  }, [])

  if (!company) {
    return (
      <div className="flex items-center justify-center h-48 text-sm text-muted-foreground">
        加载中...
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight">公司信息</h1>
          <p className="text-sm text-muted-foreground mt-1">管理公司基本资料</p>
        </div>
        <Button size="sm" className="gap-1.5">
          <Pencil className="h-4 w-4" />
          编辑
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{company.name}</CardTitle>
          <p className="text-sm text-muted-foreground">{company.nameEn}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <Building2 className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">公司名称</p>
              <p className="text-sm font-medium">{company.name}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">地址</p>
              <p className="text-sm font-medium">{company.address}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-xs text-muted-foreground">邮箱</p>
              <p className="text-sm font-medium">{company.email}</p>
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">简介</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{company.shortDesc}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
