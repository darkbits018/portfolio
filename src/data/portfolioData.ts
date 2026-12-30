import experienceData from '../content/experience.json'
import siteData from '../content/site.json'

export interface ProductionSystem {
  id: string
  title: string
  badge: string
  summary: string
  architecture: string
  stack: string[]
}

export interface ExperienceRole {
  title: string
  period: string
  summary?: string
  stack?: string[]
}

export interface EngineeringHighlight {
  title: string
  description: string
}

export interface PublicationEntry {
  title: string
  venue: string
  url?: string
  note?: string
}

export interface CertificationEntry {
  title: string
  issuer: string
  url?: string
}

export interface PersonalProject {
  order: number
  id: string
  title: string
  status: string
  draft?: boolean
  problem: string
  approach: string
  image?: string
  stack: string[]
  links?: { label: string; url: string }[]
}

export interface ArticleEntry {
  order: number
  id: string
  title: string
  context: string
  draft?: boolean
  summary: string
  url: string
}

export interface CapabilityGroup {
  category: string
  summary: string
}

const projectModules = import.meta.glob<PersonalProject>('../content/projects/*.json', {
  eager: true,
  import: 'default',
})

const writingModules = import.meta.glob<ArticleEntry>('../content/writing/*.json', {
  eager: true,
  import: 'default',
})

export const PORTFOLIO_PROFILE = {
  name: siteData.name,
  location: siteData.location,
  headline: siteData.headline,
  heroLead: siteData.heroLead,
  heroCopy: siteData.heroCopy,
  email: siteData.email,
  resumeUrl: siteData.resumeUrl,
  links: {
    github: siteData.github,
    linkedin: siteData.linkedin,
    dev: siteData.dev,
  },
}

export const ABOUT_SECTION = {
  summary: siteData.aboutSummary,
  photo: siteData.aboutPhoto,
  interests: siteData.aboutInterests,
}

export const CAPABILITIES: CapabilityGroup[] = siteData.capabilities

export const PRODUCTION_EXPERIENCE = {
  company: experienceData.company,
  location: experienceData.location,
  roles: experienceData.roles as ExperienceRole[],
  items: experienceData.items as ProductionSystem[],
  highlights: experienceData.highlights as EngineeringHighlight[],
  education: experienceData.education,
  publications: experienceData.publications as PublicationEntry[],
  certifications: experienceData.certifications as CertificationEntry[],
}

export const INDEPENDENT_BUILDS: PersonalProject[] = Object.values(projectModules)
  .filter((item) => !item.draft)
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))

export const WRITING_ENTRIES: ArticleEntry[] = Object.values(writingModules)
  .filter((item) => !item.draft)
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
