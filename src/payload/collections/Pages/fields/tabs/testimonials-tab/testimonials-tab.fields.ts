import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
  UnorderedListFeature,
} from '@payloadcms/richtext-lexical'
import { Field } from 'payload'

export const testimonialsTabFields: Field[] = [
  {
    name: 'enabled',
    label: 'Show Testimonials section',
    type: 'checkbox',
    defaultValue: false,
    admin: {
      components: {
        Field: '@/payload/fields/custom-toggle-switch/custom-toggle-switch',
        Cell: '@/payload/fields/custom-toggle-switch/Cell',
      },
    },
  },
  {
    name: 'items',
    type: 'array',
    label: 'Items',
    admin: {
      condition: (_, siblingData) => siblingData?.enabled === true,
    },
    fields: [
      {
        name: 'author',
        type: 'text',
        label: 'Author',
        required: true,
      },
      {
        name: 'quote',
        type: 'richText',
        label: 'Quote',
        required: true,
        editor: lexicalEditor({
          features: ({ rootFeatures }) => {
            return [
              ...rootFeatures,
              HeadingFeature({ enabledHeadingSizes: ['h1', 'h2'] }),
              UnorderedListFeature(),
              FixedToolbarFeature(),
              InlineToolbarFeature(),
            ]
          },
        }),
      },
    ],
  },
]
