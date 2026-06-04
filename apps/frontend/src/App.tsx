import { useState, useEffect } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from 'next-themes'
import { Toaster } from 'sonner'
import { Separator } from '@/components/ui/separator'
import { Header } from '@/layout/header'
import { HeroSection } from '@/features/home/hero-section'
import { ProjectsSection } from '@/features/projects/projects-section'
import { ServicesSection } from '@/features/services/services-section'
import { AboutSection } from '@/features/about/about-section'
import { ContactSection } from '@/features/contact/contact-section'
import { AdminLayout } from '@/features/admin/admin-layout'
import { AdminProjectsPage } from '@/features/admin/admin-projects-page'
import { AdminCompanyPage } from '@/features/admin/admin-company-page'
import { AdminServicesPage } from '@/features/admin/admin-services-page'
import { AdminTeamPage } from '@/features/admin/admin-team-page'
import { getCompany, getProjects, type Company, type Project, type Service } from '@/lib/api'

// Static service data (matches seed)
const defaultServices: Service[] = [
  { id: 1, title: '移动端开发', description: 'iOS / Android 原生与跨平台（Capacitor、React Native）App 开发，覆盖从 UI 设计到 App Store / Google Play 上架全流程。', iconName: 'Smartphone', sortOrder: 1 },
  { id: 2, title: 'PC 端 & Web 开发', description: 'React / Vue 技术栈的 Web 应用与桌面端开发，支持管理后台、数据看板、SaaS 平台等企业级项目。', iconName: 'Monitor', sortOrder: 2 },
  { id: 3, title: '从 0 到部署上线', description: '需求梳理 → 原型设计 → 前后端开发 → 服务器部署 → 运维监控，一站式承包，客户只需确认需求与验收。', iconName: 'Rocket', sortOrder: 3 },
  { id: 4, title: '技术咨询与维护', description: '现有项目技术评估、架构优化、Bug 修复与长期维护，帮助客户以最低成本保持产品健康迭代。', iconName: 'Wrench', sortOrder: 4 },
]

const fallbackCompany: Company = {
  id: 1, name: '上海影与达科技有限公司', nameEn: 'Shanghai YingYuDa Technology Co., Ltd.',
  shortDesc: '独立开发工作室，专注于移动端工具类产品的设计、开发与技术支持。覆盖教育、效率、生活服务等方向，帮助客户将创意落地为实用的小工具。',
  address: '上海市浦东新区金杨六街坊35幢402室', email: 'z1309014381@gmail.com', icp: null,
}

const fallbackProjects: Project[] = [
  { id: 1, name: '漫语町', nameEn: 'ManYu', tagline: '英语口语训练 App', description: '沉浸式英语输出训练 App，通过场景化学习、AI 口语纠错、互动剧本和沉浸式探索，帮助学习者从「看得懂」真正练到「说得出」。', logoUrl: 'https://hope.lourd.top:3605/logo.png', supportUrl: 'https://hope.lourd.top:3605/support', marketingUrl: 'https://hope.lourd.top:3605', appStoreUrl: '', googlePlayUrl: '', githubUrl: '', siteUrl: '', tags: ['AI 口语纠错', 'Chunk 学习法', '互动剧本', '沉浸探索'], platform: ['iOS', 'Android'], sortOrder: 1 },
  { id: 2, name: 'Hope · 佳麦', nameEn: 'Hope', tagline: '社区组织阅读管理平台', description: '专为社区组织内部人员设计的阅读管理平台，提供阅读本管理、即时聊天、文件共享与管理等功能，帮助组织高效协作与知识沉淀。', logoUrl: '', supportUrl: 'https://hope.lourd.top:8443', marketingUrl: 'https://hope.lourd.top:8443', appStoreUrl: '', googlePlayUrl: '', githubUrl: 'https://github.com/kirohuji/hope-front', siteUrl: 'https://hope.lourd.top:8443', tags: ['阅读本管理', '即时聊天', '文件管理', '多端支持'], platform: ['Web'], sortOrder: 2 },
]

function HomePage() {
  const [company, setCompany] = useState<Company | null>(null)
  const [projects, setProjects] = useState<Project[]>([])

  useEffect(() => {
    async function fetchData() {
      try {
        const [companyData, projectsData] = await Promise.all([getCompany(), getProjects()])
        setCompany(companyData)
        setProjects(projectsData)
      } catch {
        setCompany(fallbackCompany)
        setProjects(fallbackProjects)
      }
    }
    fetchData()
  }, [])

  const c = company ?? fallbackCompany

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-40 top-[32%] size-80 rounded-full bg-primary/[0.04] blur-3xl" />
        <div className="absolute -left-40 top-[62%] size-80 rounded-full bg-amber-300/[0.05] blur-3xl" />
      </div>

      <Header />

      <main className="flex-1">
        <HeroSection companyName={c.name} companyNameEn={c.nameEn} shortDesc={c.shortDesc} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"><Separator className="my-16 sm:my-20" /></div>
        <ProjectsSection projects={projects} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"><Separator className="my-16 sm:my-20" /></div>
        <ServicesSection services={defaultServices} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"><Separator className="my-16 sm:my-20" /></div>
        <AboutSection />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"><Separator className="my-16 sm:my-20" /></div>
        <ContactSection companyName={c.name} address={c.address} email={c.email} />
      </main>

      <footer className="border-t border-border/60 px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} 上海影与达科技有限公司. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <>
      <Toaster position="top-center" />
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <HashRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminProjectsPage />} />
            <Route path="projects" element={<AdminProjectsPage />} />
            <Route path="company" element={<AdminCompanyPage />} />
            <Route path="services" element={<AdminServicesPage />} />
            <Route path="team" element={<AdminTeamPage />} />
          </Route>
        </Routes>
      </HashRouter>
      </ThemeProvider>
    </>
  )
}
