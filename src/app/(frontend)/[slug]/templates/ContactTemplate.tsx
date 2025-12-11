import React from 'react'
import type { RequiredDataFromCollectionSlug } from 'payload'

type ContactTemplateProps = {
  page: RequiredDataFromCollectionSlug<'pages'>
}

export const ContactTemplate: React.FC<ContactTemplateProps> = ({ page }) => {
  const { contactPage } = page

  // Add contact page content here when fields are added to CMS
  return (
    <div className="container">
      <div className="max-w-[48rem] mx-auto">
        {/* Contact page content will be rendered here */}
      </div>
    </div>
  )
}

