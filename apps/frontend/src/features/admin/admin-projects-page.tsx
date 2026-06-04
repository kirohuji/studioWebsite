import { useState, useEffect } from 'react'
import { Plus, Pencil, ExternalLink, Github } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getProjects, type Project } from '@/lib/api'

export function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])

  useEffect(() => {
    getProjects().then(setProjects).catch(() => {})
  }, [])

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight">项目管理</h1>
          <p className="text-sm text-muted-foreground mt-1">管理旗下产品信息</p>
        </div>
        <Button size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" />
          添加项目
        </Button>
      </div>

      <div className="space-y-4">
        {projects.map((project) => (
          <Card key={project.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>
                    {project.name}
                    <span className="ml-2 text-sm font-normal text-muted-foreground">
                      {project.nameEn}
                    </span>
                  </CardTitle>
                  <p className="text-sm text-primary mt-0.5">{project.tagline}</p>
                </div>
                <Button variant="ghost" size="icon-sm">
                  <Pencil className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-3">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="text-sm text-muted-foreground mb-3">
                <span className="font-medium text-foreground">平台：</span>
                {project.platform.join('、')}
              </div>

              <div className="flex flex-wrap gap-4 text-sm">
                {project.marketingUrl && (
                  <a href={project.marketingUrl} target="_blank" rel="noopener noreferrer"
                     className="inline-flex items-center gap-1 text-primary hover:text-primary/80">
                    <ExternalLink className="h-3.5 w-3.5" /> Marketing URL
                  </a>
                )}
                {project.supportUrl && (
                  <a href={project.supportUrl} target="_blank" rel="noopener noreferrer"
                     className="inline-flex items-center gap-1 text-primary hover:text-primary/80">
                    <ExternalLink className="h-3.5 w-3.5" /> Support URL
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                     className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground">
                    <Github className="h-3.5 w-3.5" /> GitHub
                  </a>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
