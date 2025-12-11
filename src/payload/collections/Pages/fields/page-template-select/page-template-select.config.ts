import type { Field } from 'payload'

export const pageTemplateSelectField: Field = {
  name: 'template',
  type: 'select',
  label: 'Page template',
  required: true,
  defaultValue: 'homepage',
  options: [
    { label: 'Homepage', value: 'homepage' },
    { label: 'Teachers', value: 'teachers' },
    { label: 'Timetable', value: 'timetable' },
    { label: 'Contact', value: 'contact' },
  ],
}
