import CustomToggleSwitch from './custom-toggle-switch'
import Cell from './Cell'
import type { Field } from 'payload'

const toggleField: Field = {
  name: 'toggle',
  type: 'checkbox',
  admin: {
    components: {
      Field: CustomToggleSwitch as any,
      Cell: Cell as any,
    },
  },
}

export default toggleField
