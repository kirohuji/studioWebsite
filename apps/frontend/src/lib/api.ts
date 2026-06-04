const API_BASE = '/api/v1'

async function fetchApi<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`)
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  const json = await res.json()
  return json.data as T
}

export interface Company {
  id: number
  name: string
  nameEn: string
  shortDesc: string
  address: string
  email: string
  icp: string | null
}

export interface Project {
  id: number
  name: string
  nameEn: string
  tagline: string
  description: string
  logoUrl: string | null
  supportUrl: string | null
  marketingUrl: string | null
  appStoreUrl: string | null
  googlePlayUrl: string | null
  githubUrl: string | null
  siteUrl: string | null
  tags: string[]
  platform: string[]
  sortOrder: number
}

export interface Service {
  id: number
  title: string
  description: string
  iconName: string | null
  sortOrder: number
}

export function getCompany() {
  return fetchApi<Company>('/company')
}

export function getProjects() {
  return fetchApi<Project[]>('/projects')
}
