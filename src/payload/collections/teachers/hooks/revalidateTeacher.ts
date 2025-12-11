import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'
import { Teacher } from '@/payload-types'

export const revalidateTeacher: CollectionAfterChangeHook<Teacher> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      const path = `/teachers/${doc.slug}`

      payload.logger.info(`Revalidating teacher at path: ${path}`)

      revalidatePath(path)
      revalidateTag('teachers-sitemap')
    }

    // If the teacher was previously published, we need to revalidate the old path
    if (previousDoc._status === 'published' && doc._status !== 'published') {
      const oldPath = `/teachers/${previousDoc.slug}`

      payload.logger.info(`Revalidating old teacher at path: ${oldPath}`)

      revalidatePath(oldPath)
      revalidateTag('teachers-sitemap')
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Teacher> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) {
    const path = `/teachers/${doc?.slug}`

    revalidatePath(path)
    revalidateTag('teachers-sitemap')
  }

  return doc
}
