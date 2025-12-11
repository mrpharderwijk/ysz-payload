import { link } from '@/payload/fields/link'
import type { GlobalConfig } from 'payload'

export const SettingsConfig: GlobalConfig = {
  slug: 'settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
  ],
  // hooks: {
  //   afterChange: [revalidateHeader],
  // },
}
