import type { AccessArgs } from 'payload'

import type { User } from '@/payload-types'

type isAuthenticated = (args: AccessArgs<User>) => boolean

export const authenticated: isAuthenticated = ({ req: { user } }) => {
  return Boolean(user)
}

export const isAdmin: isAuthenticated = ({ req: { user } }) => {
  return Boolean(user?.role === 'admin')
}

export const isAdminOrCreatedBy: isAuthenticated = ({ req: { user, data } }) => {
  // Allow admins to update any, or users to update their own profile
  if (!user) return false
  if (user.role === 'admin') return true
  return Boolean(user.id === data?.id)
}

export const isAdminOrOwnAccount: isAuthenticated = ({ req: { user, data } }) => {
  // Allow admins to access any, or users to access their own account
  if (!user) return false
  if (user.role === 'admin') return true
  return Boolean(user.id === data?.['_id'] || user.id === data?.id)
}
