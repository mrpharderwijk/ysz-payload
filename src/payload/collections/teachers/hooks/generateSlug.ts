import type { CollectionBeforeValidateHook } from 'payload'

import { toKebabCase } from '@/payload/utilities/toKebabCase'
import { slugify } from 'payload/shared'

export const generateSlug: CollectionBeforeValidateHook = ({ data, operation }) => {
  if (operation === 'create' || operation === 'update') {
    if (data?.firstName) {
      const firstName = data.firstName as string
      const lastName = (data.lastName as string) || ''

      // Combine firstName and lastName, filter out empty strings, and join with hyphen
      const slugParts = [firstName, lastName].filter(Boolean)
      const slug = slugify(toKebabCase(slugParts.join('-')))

      if (slug) {
        data.slug = slug
      }
    }
  }

  return data
}
