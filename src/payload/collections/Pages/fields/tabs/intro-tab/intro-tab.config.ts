import type { NamedTab } from 'payload'
import { introTabFields } from '@/payload/collections/Pages/fields/tabs/intro-tab/intro-tab.fields'

export const introTab: NamedTab = {
  name: 'intro',
  label: 'Intro',
  fields: [...introTabFields],
  admin: {
    condition: (data) => {
      return data?.template === 'homepage'
    },
  },
}
