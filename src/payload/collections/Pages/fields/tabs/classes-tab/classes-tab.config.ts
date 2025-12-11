import { classesTabFields } from '@/payload/collections/Pages/fields/tabs/classes-tab/classes-tab.fields'
import { NamedTab } from 'payload'

export const classesTab: NamedTab = {
  name: 'classes',
  label: 'Classes',
  fields: [...classesTabFields],
  admin: {
    condition: (data) => data?.template === 'homepage',
  },
}
