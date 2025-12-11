import type { CollectionBeforeValidateHook } from 'payload'

import { toKebabCase } from '@/payload/utilities/toKebabCase'
import { slugify } from 'payload/shared'

export const generateSlug: CollectionBeforeValidateHook = ({ data, operation }) => {
  if (operation === 'create' || operation === 'update') {
    if (data?.title) {
      const slug = slugify(toKebabCase(data.title))

      if (!!slug) {
        data.slug = slug
      }
    }
  }

  return data
}
