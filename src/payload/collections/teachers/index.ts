import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'

import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import {
  InlineToolbarFeature,
  FixedToolbarFeature,
  UnorderedListFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import {
  revalidateDelete,
  revalidateTeacher,
} from '@/payload/collections/teachers/hooks/revalidateTeacher'
import { generateSlug } from '@/payload/collections/teachers/hooks/generateSlug'
// import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'

export const Teachers: CollectionConfig = {
  slug: 'teachers',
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
    defaultColumns: ['firstName', 'lastName', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'teachers',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'teachers',
        req,
      }),
    useAsTitle: 'firstName',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'firstName',
          type: 'text',
          required: true,
        },
        {
          name: 'lastName',
          type: 'text',
          required: false,
        },
      ],
    },
    {
      name: 'description',
      type: 'richText',
      required: true,
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            UnorderedListFeature(),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
          ]
        },
      }),
    },
    {
      name: 'emailAddress',
      type: 'email',
      required: false,
    },
    {
      name: 'phoneNumber',
      type: 'text',
      required: false,
    },
    {
      name: 'website',
      type: 'text',
      required: false,
    },
    {
      name: 'classesTimetable',
      type: 'array',
      label: 'Timetable Classes',
      labels: {
        singular: 'Day',
        plural: 'Days',
      },
      required: false,
      admin: {
        components: {
          RowLabel: '@/payload/collections/teachers/RowLabel#RowLabel',
        },
      },
      fields: [
        {
          name: 'day',
          type: 'select',
          label: 'Day',
          options: [
            {
              label: 'Monday',
              value: 'monday',
            },
            {
              label: 'Tuesday',
              value: 'tuesday',
            },
            {
              label: 'Wednesday',
              value: 'wednesday',
            },
            {
              label: 'Thursday',
              value: 'thursday',
            },
            {
              label: 'Friday',
              value: 'friday',
            },
            {
              label: 'Saturday',
              value: 'saturday',
            },
            {
              label: 'Sunday',
              value: 'sunday',
            },
          ],
          required: true,
        },
        {
          name: 'startTime',
          type: 'date',
          admin: {
            date: {
              pickerAppearance: 'timeOnly',
              timeFormat: 'HH:mm',
              displayFormat: 'HH:mm',
              timeIntervals: 15,
            },
          },
          label: 'Start time',
          required: true,
        },
        {
          name: 'endTime',
          type: 'date',
          admin: {
            date: {
              pickerAppearance: 'timeOnly',
              timeFormat: 'HH:mm',
              displayFormat: 'HH:mm',
              timeIntervals: 15,
            },
          },
          label: 'End Time',
          required: true,
        },
        // {
        //   name: 'yogaType',
        //   type: 'relationship',
        //   label: 'Yoga Type',
        //   required: true,
        //   relationTo: 'yogaTypes',
        // },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    slugField({ useAsSlug: 'firstName' }),
  ],
  hooks: {
    afterChange: [revalidateTeacher],
    beforeChange: [populatePublishedAt],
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
