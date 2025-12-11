import { testimonialsTabFields } from '@/payload/collections/Pages/fields/tabs/testimonials-tab/testimonials-tab.fields'
import { NamedTab } from 'payload'

export const testimonialsTab: NamedTab = {
  name: 'testimonials',
  label: 'Testimonials',
  fields: [...testimonialsTabFields],
  admin: {
    condition: (data) => data?.template === 'homepage',
  },
}
