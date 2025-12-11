import type { CollectionConfig } from 'payload'

import { authenticated, isAdmin, isAdminOrOwnAccount } from '../../access/authenticated'

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    admin: authenticated,
    create: isAdmin,
    delete: isAdmin,
    read: authenticated,
    update: authenticated,
  },
  admin: {
    group: 'Globals',
    defaultColumns: ['name', 'email', 'role'],
    useAsTitle: 'name',
    hidden: ({ user }) => {
      // Hide Users collection from navigation menu for Editors
      return user?.role !== 'admin'
    },
  },
  auth: true,
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'role',
      type: 'select',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
      required: true,
      defaultValue: 'editor',
    },
  ],
  timestamps: true,
}
