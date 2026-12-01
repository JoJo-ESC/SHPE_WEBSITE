import type { IconName } from '../components/Icon'
import { DOCS, FORMS, SOCIAL } from './site'

export type ResourceKind = 'Forms' | 'Documents' | 'Social'

export type Resource = {
  title: string
  description: string
  kind: ResourceKind
  tag: string
  href: string
  icon: IconName
}

// Each kind is its own group on the Resources page, in this order
export const RESOURCE_GROUPS: { kind: ResourceKind; title: string; intro: string }[] = [
  { kind: 'Forms', title: 'Forms', intro: 'Google Forms for members. Submit your resume, get reimbursed, join a committee or help out with Outreach Weekend.' },
  { kind: 'Documents', title: 'Documents', intro: 'Official chapter documents, ready to read or download.' },
  { kind: 'Social', title: 'Social Media', intro: 'Follow along for event announcements, photos and chapter news.' },
]

export const RESOURCES: Resource[] = [
  { kind: 'Forms', icon: 'briefcase', tag: 'Google Form', title: 'Resume Submission', description: 'Send us your resume to share with company partners.', href: FORMS.resume },
  { kind: 'Forms', icon: 'receipt', tag: 'Google Form', title: 'Reimbursement Form', description: 'Request reimbursement for approved chapter expenses.', href: FORMS.reimbursement },
  { kind: 'Forms', icon: 'users', tag: 'Google Form', title: 'Committee Application', description: 'Apply to join one of our seven committees.', href: FORMS.committee },
  { kind: 'Forms', icon: 'pin', tag: 'Google Form', title: 'Outreach Weekend Committee Application', description: 'RPI students: apply by December 6 to help plan Outreach Weekend 2027.', href: FORMS.outreachCommittee },
  { kind: 'Forms', icon: 'form', tag: 'Coming soon', title: 'Outreach Weekend Registration', description: 'High school students: apply to be part of Outreach Weekend.', href: FORMS.outreachRegistration },
  { kind: 'Forms', icon: 'home', tag: 'Coming soon', title: 'Outreach Weekend Host Application', description: 'RPI students: apply to host a visiting student.', href: FORMS.outreachHost },
  { kind: 'Documents', icon: 'file', tag: 'PDF · 6.7 MB', title: 'Corporate Solicitation Package 2026–27', description: 'Sponsorship opportunities for companies and partners.', href: DOCS.solicitation },
  { kind: 'Documents', icon: 'book', tag: 'PDF · 285 KB', title: 'SHPE-Rensselaer Constitution', description: 'The rules and regulations that govern our chapter.', href: DOCS.constitution },
  { kind: 'Social', icon: 'instagram', tag: '@shperpi', title: 'Instagram', description: 'Event announcements, photos and chapter news.', href: SOCIAL.instagram },
  { kind: 'Social', icon: 'instagram', tag: '@shperpioutreach', title: 'Outreach Instagram', description: 'Everything Outreach Weekend and K-12 outreach.', href: SOCIAL.outreachInstagram },
  { kind: 'Social', icon: 'tiktok', tag: '@shperpi', title: 'TikTok', description: 'Short videos from chapter life.', href: SOCIAL.tiktok },
  { kind: 'Social', icon: 'youtube', tag: '@shperpi', title: 'YouTube', description: 'Recorded events and chapter videos.', href: SOCIAL.youtube },
  { kind: 'Social', icon: 'linkedin', tag: 'SHPE-Rensselaer', title: 'LinkedIn', description: 'Professional updates and alumni connections.', href: SOCIAL.linkedin },
]
