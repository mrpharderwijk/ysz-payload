import React from 'react'
import type { RequiredDataFromCollectionSlug } from 'payload'
import RichText from '@/payload/elements/RichText'
import { CMSLink } from '@/payload/elements/Link'
import { IntroSection } from '@/payload/elements/intro-section/intro-section'

type HomepageTemplateProps = {
  page: RequiredDataFromCollectionSlug<'pages'>
}

export const HomepageTemplate: React.FC<HomepageTemplateProps> = ({ page }) => {
  const { template, intro, classes, testimonials } = page

  if (template !== 'homepage') {
    return null
  }

  return (
    <div className="container">
      {intro?.enabled && intro.description && <IntroSection description={intro.description} />}

      {/* Classes Section */}
      {classes?.enabled && (
        <section className="my-16">
          <div className="max-w-[48rem] mx-auto text-center">
            {classes.title && (
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{classes.title}</h2>
            )}
            {classes.subtitle && (
              <p className="text-xl text-muted-foreground mb-6">{classes.subtitle}</p>
            )}
            {classes.description && (
              <div className="mb-8">
                <RichText data={classes.description} enableGutter={false} />
              </div>
            )}
            {classes.link && (
              <div className="mt-8">
                {classes.link.type === 'internal' &&
                  typeof classes.link.page === 'object' &&
                  classes.link.page?.slug && (
                    <CMSLink
                      type="reference"
                      reference={{
                        relationTo: 'pages',
                        value: classes.link.page,
                      }}
                      appearance="default"
                    >
                      Learn More
                    </CMSLink>
                  )}
                {classes.link.type === 'external' && classes.link.url && (
                  <CMSLink type="custom" url={classes.link.url} appearance="default">
                    Learn More
                  </CMSLink>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      {testimonials?.enabled && (
        <section className="my-16">
          <div className="max-w-[48rem] mx-auto">
            {/* Add testimonials content here when fields are added to CMS */}
          </div>
        </section>
      )}
    </div>
  )
}
