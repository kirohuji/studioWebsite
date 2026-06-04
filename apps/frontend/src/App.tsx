import { useState, useEffect } from 'react'
import { Toaster } from 'sonner'
import { RootLayout } from '@/layout/root-layout'
import { HeroSection } from '@/features/home/hero-section'
import { ProjectsSection } from '@/features/projects/projects-section'
import { ServicesSection } from '@/features/services/services-section'
import { AboutSection } from '@/features/about/about-section'
import { ContactSection } from '@/features/contact/contact-section'
import { getCompany, getProjects, type Company, type Project, type Service } from '@/lib/api'

// Static service data (matches seed)
const defaultServices: Service[] = [
  {
    id: 1,
    title: '移动端开发',
    description:
      'iOS / Android 原生与跨平台（Capacitor、React Native）App 开发，覆盖从 UI 设计到 App Store / Google Play 上架全流程。',
    iconName: 'Smartphone',
    sortOrder: 1,
  },
  {
    id: 2,
    title: 'PC 端 & Web 开发',
    description:
      'React / Vue 技术栈的 Web 应用与桌面端开发，支持管理后台、数据看板、SaaS 平台等企业级项目。',
    iconName: 'Monitor',
    sortOrder: 2,
  },
  {
    id: 3,
    title: '从 0 到部署上线',
    description:
      '需求梳理 → 原型设计 → 前后端开发 → 服务器部署 → 运维监控，一站式承包，客户只需确认需求与验收。',
    iconName: 'Rocket',
    sortOrder: 3,
  },
  {
    id: 4,
    title: '技术咨询与维护',
    description:
      '现有项目技术评估、架构优化、Bug 修复与长期维护，帮助客户以最低成本保持产品健康迭代。',
    iconName: 'Wrench',
    sortOrder: 4,
  },
]

// Fallback data when API is unavailable
const fallbackCompany: Company = {
  id: 1,
  name: '上海影与达科技有限公司',
  nameEn: 'Shanghai YingYuDa Technology Co., Ltd.',
  shortDesc:
    '独立开发工作室，专注于移动端工具类产品的设计、开发与技术支持。覆盖教育、效率、生活服务等方向，帮助客户将创意落地为实用的小工具。',
  address: '上海市浦东新区金杨六街坊35幢402室',
  email: 'z1309014381@gmail.com',
  icp: null,
}

const fallbackProjects: Project[] = [
  {
    id: 1,
    name: '漫语町',
    nameEn: 'ManYu',
    tagline: '英语口语训练 App',
    description:
      '沉浸式英语输出训练 App，通过场景化学习、AI 口语纠错、互动剧本和沉浸式探索，帮助学习者从「看得懂」真正练到「说得出」。',
    logoUrl: 'https://hope.lourd.top:3605/logo.png',
    supportUrl: 'https://hope.lourd.top:3605/support',
    marketingUrl: 'https://hope.lourd.top:3605',
    appStoreUrl: '',
    googlePlayUrl: '',
    githubUrl: '',
    siteUrl: '',
    tags: ['AI 口语纠错', 'Chunk 学习法', '互动剧本', '沉浸探索'],
    platform: ['iOS', 'Android'],
    sortOrder: 1,
  },
  {
    id: 2,
    name: 'Hope · 佳麦',
    nameEn: 'Hope',
    tagline: '社区组织阅读管理平台',
    description:
      '专为社区组织内部人员设计的阅读管理平台，提供阅读本管理、即时聊天、文件共享与管理等功能，帮助组织高效协作与知识沉淀。',
    logoUrl: '',
    supportUrl: 'https://hope.lourd.top:8443',
    marketingUrl: 'https://hope.lourd.top:8443',
    appStoreUrl: '',
    googlePlayUrl: '',
    githubUrl: 'https://github.com/kirohuji/hope-front',
    siteUrl: 'https://hope.lourd.top:8443',
    tags: ['阅读本管理', '即时聊天', '文件管理', '多端支持'],
    platform: ['Web'],
    sortOrder: 2,
  },
]

export default function App() {
  const [company, setCompany] = useState<Company | null>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const [companyData, projectsData] = await Promise.all([
          getCompany(),
          getProjects(),
        ])
        setCompany(companyData)
        setProjects(projectsData)
      } catch {
        // Fallback to static data if API unavailable
        setCompany(fallbackCompany)
        setProjects(fallbackProjects)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const c = company ?? fallbackCompany

  return (
    <>
      <Toaster position="top-center" />
      <RootLayout>
        <HeroSection
          companyName={c.name}
          companyNameEn={c.nameEn}
          shortDesc={c.shortDesc}
        />
        <ProjectsSection projects={projects} />
        <ServicesSection services={defaultServices} />
        <AboutSection />
        <ContactSection
          companyName={c.name}
          address={c.address}
          email={c.email}
        />
      </RootLayout>
    </>
  )
}
