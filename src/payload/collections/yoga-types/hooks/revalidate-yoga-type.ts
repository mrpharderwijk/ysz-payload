import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'
import { YogaType } from '@/payload-types'
import { revalidatePath, revalidateTag } from 'next/cache'

export const revalidateYogaType: CollectionAfterChangeHook<YogaType> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      const path = `/yoga-type/${doc.slug}`

      payload.logger.info(`Revalidating post at path: ${path}`)

      revalidatePath(path)
      revalidateTag('yoga-types-sitemap')
    }

    // If the post was previously published, we need to revalidate the old path
    if (previousDoc._status === 'published' && doc._status !== 'published') {
      const oldPath = `/yoga-type/${previousDoc.slug}`

      payload.logger.info(`Revalidating old post at path: ${oldPath}`)

      revalidatePath(oldPath)
      revalidateTag('yoga-types-sitemap')
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<YogaType> = ({
  doc,
  req: { context },
}) => {
  if (!context.disableRevalidate) {
    const path = `/yoga-type/${doc?.slug}`

    revalidatePath(path)
    revalidateTag('yoga-types-sitemap')
  }

  return doc
}
