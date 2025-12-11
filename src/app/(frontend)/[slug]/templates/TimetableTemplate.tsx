import React from 'react'
import type { RequiredDataFromCollectionSlug } from 'payload'

type TimetableTemplateProps = {
  page: RequiredDataFromCollectionSlug<'pages'>
}

export const TimetableTemplate: React.FC<TimetableTemplateProps> = ({ page }) => {
  const { timetablePage } = page

  // Add timetable page content here when fields are added to CMS
  return (
    <div className="container">
      <div className="max-w-[48rem] mx-auto">
        {/* Timetable page content will be rendered here */}
      </div>
    </div>
  )
}

