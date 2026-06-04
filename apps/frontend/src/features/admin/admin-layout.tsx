import { useState } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  FolderKanban,
  Building2,
  Wrench,
  Users,
  ChevronDown,
  Menu,
  X,
  ArrowLeft,
} from 'lucide-react'
import { cn } from '@/lib/cn'

const navGroups = [
  {
    label: '内容管理',
    icon: FolderKanban,
    items: [
      { label: '项目管理', icon: FolderKanban, path: '/admin/projects' },
      { label: '服务管理', icon: Wrench, path: '/admin/services' },
    ],
  },
  {
    label: '系统设置',
    icon: Building2,
    items: [
      { label: '公司信息', icon: Building2, path: '/admin/company' },
      { label: '团队成员', icon: Users, path: '/admin/team' },
    ],
  },
]

export function AdminLayout() {
  const location = useLocation()
  const currentPath = location.pathname
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(() => {
    const active = new Set<string>()
    for (const group of navGroups) {
      if (group.items.some((item) => currentPath === item.path)) {
        active.add(group.label)
      }
    }
    return active
  })

  const toggleGroup = (label: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev)
      if (next.has(label)) next.delete(label)
      else next.add(label)
      return next
    })
  }

  const isActive = (path: string) => currentPath === path

  const sidebar = (
    <nav className="flex flex-col gap-1 p-3">
      {navGroups.map((group) => {
        const expanded = expandedGroups.has(group.label)
        const GroupIcon = group.icon
        const hasActive = group.items.some((item) => isActive(item.path))
        return (
          <div key={group.label}>
            <button
              type="button"
              onClick={() => toggleGroup(group.label)}
              className={cn(
                'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors',
                hasActive ? 'text-foreground' : 'text-muted-foreground/60 hover:text-muted-foreground',
              )}
            >
              <GroupIcon className="h-3.5 w-3.5" />
              <span className="flex-1 text-left">{group.label}</span>
              <ChevronDown
                className={cn('h-3.5 w-3.5 transition-transform', expanded && 'rotate-180')}
              />
            </button>
            {expanded && (
              <div className="ml-2 mt-0.5 space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setSidebarOpen(false)}
                      className={cn(
                        'flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors',
                        isActive(item.path)
                          ? 'bg-primary/10 text-primary font-medium'
                          : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground',
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
    </nav>
  )

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="flex h-12 items-center gap-3 border-b border-border/50 bg-card px-4">
        <button
          type="button"
          className="md:hidden flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
            <LayoutDashboard className="h-3.5 w-3.5 text-primary-foreground" />
          </div>
          <span className="text-sm font-semibold tracking-tight">管理后台</span>
        </div>
        <div className="flex-1" />
        <Link
          to="/"
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          返回前台
        </Link>
      </header>

      <div className="flex">
        {/* Desktop sidebar */}
        <aside className="hidden md:flex w-56 flex-shrink-0 border-r border-border/50 bg-card min-h-[calc(100vh-3rem)]">
          {sidebar}
        </aside>

        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div
              className="fixed inset-0 bg-black/20"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="fixed left-0 top-12 bottom-0 w-64 bg-card border-r border-border/50 overflow-y-auto z-50">
              {sidebar}
            </aside>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1 p-4 lg:p-6 min-h-[calc(100vh-3rem)]">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
