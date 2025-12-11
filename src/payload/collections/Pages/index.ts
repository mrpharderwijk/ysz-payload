import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { hero } from '@/payload/heros/config'

import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'
import { ensureSingleHomepage } from './hooks/ensureSingleHomepage'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { pageTemplateSelectField } from '@/payload/collections/Pages/fields/page-template-select/page-template-select.config'
import { introTab } from '@/payload/collections/Pages/fields/tabs/intro-tab/intro-tab.config'
import { classesTab } from '@/payload/collections/Pages/fields/tabs/classes-tab/classes-tab.config'
import { testimonialsTab } from '@/payload/collections/Pages/fields/tabs/testimonials-tab/testimonials-tab.config'
import { generateSlug } from '@/payload/collections/Pages/hooks/generateSlug'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },

    // 1. Page template select
    pageTemplateSelectField,

    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero',
          admin: {
            condition: (data) => data?.template !== 'homepage',
          },
        },

        introTab,
        classesTab,
        testimonialsTab,

        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'isHomepage',
      type: 'checkbox',
      label: 'Use as homepage',
      admin: {
        position: 'sidebar',
        description:
          'Mark this page as the current homepage. Only one page can be set as homepage.',
        components: {
          Field: '@/payload/fields/custom-toggle-switch/custom-toggle-switch',
          Cell: '@/payload/fields/custom-toggle-switch/Cell',
        },
      },

      defaultValue: false,
    },
    slugField({ useAsSlug: 'title' }),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt, ensureSingleHomepage],
    beforeValidate: [generateSlug],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
