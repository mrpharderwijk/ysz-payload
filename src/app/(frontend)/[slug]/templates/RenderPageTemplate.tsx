import React from 'react'
import type { Page } from '@/payload-types'
import type { RequiredDataFromCollectionSlug } from 'payload'
import { HomepageTemplate } from './HomepageTemplate'
import { TeachersTemplate } from './TeachersTemplate'
import { TimetableTemplate } from './TimetableTemplate'
import { ContactTemplate } from './ContactTemplate'

type RenderPageTemplateProps = {
  page: RequiredDataFromCollectionSlug<'pages'>
}

const mapTemplateToComponent = {
  homepage: HomepageTemplate,
  teachers: TeachersTemplate,
  timetable: TimetableTemplate,
  contact: ContactTemplate,
}

export const RenderPageTemplate: React.FC<RenderPageTemplateProps> = ({ page }) => {
  const { template } = page
  const TemplateComponent = mapTemplateToComponent[template]

  return TemplateComponent ? <TemplateComponent page={page} /> : null
}
