export type MemoryCategory = 'all' | 'daily' | 'celebration' | 'travel'
export type MemoryYear = 'all' | '2023' | '2024' | '2025' | '2026'

export interface NavItem {
  id: string
  label: string
}

export interface StoryMilestone {
  id: string
  date: string
  chapter: string
  title: string
  description: string
  quote: string
  image: string
  imageAlt: string
  imagePosition?: string
  archiveUrl?: string
  archiveLabel?: string
}

export interface MemoryItem {
  id: string
  title: string
  year: Exclude<MemoryYear, 'all'>
  date: string
  location: string
  category: Exclude<MemoryCategory, 'all'>
  caption: string
  image: string
  alt: string
  objectPosition?: string
}

export interface VowItem {
  number: string
  title: string
  detail: string
}

export interface ArchiveLink {
  date: string
  label: string
  url: string
}
