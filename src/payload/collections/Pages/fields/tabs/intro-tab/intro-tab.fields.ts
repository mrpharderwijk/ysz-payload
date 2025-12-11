import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  UnorderedListFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import type { Field } from 'payload'

export const introTabFields: Field[] = [
  {
    name: 'enabled',
    type: 'checkbox',
    label: 'Show Intro section',
    defaultValue: false,
    admin: {
      components: {
        Field: '@/payload/fields/custom-toggle-switch/custom-toggle-switch',
        Cell: '@/payload/fields/custom-toggle-switch/Cell',
      },
    },
  },
  {
    name: 'description',
    label: 'Intro description',
    type: 'richText',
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
    admin: {
      // only show when intro.enabled === true
      condition: (_, siblingData) => siblingData?.enabled === true,
    },
  },
]
