import type { AccessArgs } from 'payload'

import type { User } from '@/payload-types'
import { isAdmin } from '@/payload/access/authenticated'

type PaymentAccess = (args: AccessArgs) => boolean | { user: { equals: number | string } }

export const canViewOwnPayments: PaymentAccess = ({ req: { user } }) => {
  if (!user) return false

  // Admins can view all payments
  if (user.role === 'admin') return true

  // Users can only view their own payments
  return {
    user: {
      equals: user.id,
    },
  }
}

export const canCreateOwnPayment: PaymentAccess = isAdmin

export const canUpdateOwnPayment: PaymentAccess = isAdmin
