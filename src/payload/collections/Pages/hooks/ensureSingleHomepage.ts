import type { CollectionBeforeChangeHook } from 'payload'
import type { Page } from '@/payload-types'

export const ensureSingleHomepage: CollectionBeforeChangeHook<Page> = async ({
  data,
  operation,
  req,
  originalDoc,
}) => {
  // Only check if isHomepage is being set to true
  if (data.isHomepage === true) {
    const payload = req.payload

    // Find any other pages that are currently set as homepage
    const existingHomepage = await payload.find({
      collection: 'pages',
      where: {
        isHomepage: {
          equals: true,
        },
        // Exclude the current document if we're updating
        ...(operation === 'update' && originalDoc?.id
          ? {
              id: {
                not_equals: originalDoc.id,
              },
            }
          : {}),
      },
      limit: 1,
      pagination: false,
    })

    // If another page is already set as homepage, unset it
    if (existingHomepage.docs && existingHomepage.docs.length > 0) {
      const otherHomepage = existingHomepage.docs[0]

      await payload.update({
        collection: 'pages',
        id: otherHomepage.id,
        data: {
          isHomepage: false,
        },
        context: {
          disableRevalidate: true, // Prevent revalidation for the unset operation
        },
      })
    }
  }

  return data
}

