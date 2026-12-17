export interface Project {
  _id: string
  title: string
  category: string
  description: string
  image: string
  images?: string[]
  software?: string
  featured: boolean
  order: number
  published: boolean
  createdAt?: string
  updatedAt?: string
}

export interface ExperienceItem {
  date: string
  title: string
  company: string
  points: string[]
}

export interface EducationItem {
  title: string
  detail: string
}

export interface ProcessItem {
  step: string
  title: string
  detail: string
}

export interface SiteContent {
  _id?: string
  key?: string
  brand: string
  role: string
  headline: string
  lead: string
  about: string
  aboutFocus: string
  skills: string[]
  experience: ExperienceItem[]
  education: EducationItem[]
  process: ProcessItem[]
  email: string
  phone: string
  location: string
  heroImage: string
  aboutImage: string
}

export interface Message {
  _id: string
  name: string
  email: string
  subject: string
  message: string
  read: boolean
  createdAt: string
}

export interface AdminUser {
  id?: string
  _id?: string
  email: string
  name: string
}
