import type { Field } from 'payload'

export const classesTabFields: Field[] = [
  {
    name: 'enabled',
    label: 'Show Classes section',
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
    name: 'title',
    type: 'text',
    label: 'Title',
    admin: {
      condition: (_, siblingData) => siblingData?.enabled === true,
    },
  },
  {
    name: 'subtitle',
    type: 'text',
    label: 'Subtitle',
    admin: {
      condition: (_, siblingData) => siblingData?.enabled === true,
    },
  },
  {
    name: 'description',
    type: 'richText',
    label: 'Description',
    admin: {
      condition: (_, siblingData) => siblingData?.enabled === true,
    },
  },

  // Link group: internal page or external URL
  {
    name: 'link',
    type: 'group',
    label: 'Link',
    admin: {
      condition: (_, siblingData) => siblingData?.enabled === true,
    },
    fields: [
      {
        name: 'type',
        type: 'select',
        label: 'Link type',
        defaultValue: 'internal',
        options: [
          { label: 'Internal page', value: 'internal' },
          { label: 'External URL', value: 'external' },
        ],
      },
      {
        name: 'page',
        type: 'relationship',
        label: 'Internal page',
        relationTo: 'pages',
        admin: {
          condition: (_, siblingData) => siblingData?.type === 'internal',
        },
      },
      {
        name: 'url',
        type: 'text',
        label: 'External URL',
        admin: {
          condition: (_, siblingData) => siblingData?.type === 'external',
        },
      },
    ],
  },
]
