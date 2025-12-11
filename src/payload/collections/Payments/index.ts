import type { CollectionConfig } from 'payload'

import { authenticated, isAdmin } from '../../access/authenticated'
import { PaymentStatusCell } from './PaymentStatusCell'
import { PaymentActions } from './PaymentActions'

export const Payments: CollectionConfig = {
  slug: 'payments',
  access: {
    admin: authenticated,
    create: isAdmin,
    delete: isAdmin, // Only admins should delete payments
    read: authenticated,
    update: isAdmin,
  },
  admin: {
    group: 'Payments',
    defaultColumns: [
      'invoiceNumber',
      'user',
      'amount',
      'status',
      '_actions',
      'dueDate',
      'updatedAt',
    ],
    useAsTitle: 'invoiceNumber',
    description: 'Manage subscription payments and invoices',
    components: {
      views: {
        edit: {
          BeforeForm: PaymentActions as any,
        },
      },
    },
  },
  fields: [
    {
      name: 'invoiceNumber',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'Unique invoice number for this payment',
      },
    },
    {
      name: 'user',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      admin: {
        description: 'The user who owns this payment',
      },
    },
    {
      name: 'amount',
      type: 'number',
      required: true,
      min: 0,
      admin: {
        description: 'Payment amount in cents (e.g., 10000 = $100.00)',
        step: 1,
      },
    },
    {
      name: 'currency',
      type: 'select',
      required: true,
      defaultValue: 'usd',
      options: [
        { label: 'USD', value: 'usd' },
        { label: 'EUR', value: 'eur' },
        { label: 'GBP', value: 'gbp' },
      ],
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'open',
      options: [
        { label: 'Open', value: 'open' },
        { label: 'Pending', value: 'pending' },
        { label: 'Paid', value: 'paid' },
        { label: 'Refused', value: 'refused' },
      ],
      admin: {
        description: 'Current status of the payment',
        components: {
          Cell: PaymentStatusCell as any,
        },
      },
    },
    {
      name: 'dueDate',
      type: 'date',
      required: true,
      admin: {
        description: 'Date when payment is due',
      },
    },
    {
      name: 'paidDate',
      type: 'date',
      admin: {
        description: 'Date when payment was completed',
        condition: (data) => data?.status === 'paid',
      },
    },
    {
      name: 'description',
      type: 'text',
      admin: {
        description: 'Description of what this payment is for',
      },
    },
    {
      name: 'paymentMethod',
      type: 'select',
      options: [
        { label: 'Credit Card', value: 'card' },
        { label: 'Bank Transfer', value: 'bank_transfer' },
        { label: 'Other', value: 'other' },
      ],
      admin: {
        description: 'Method used for payment',
        condition: (data) => data?.status === 'paid',
      },
    },
    {
      name: 'transactionId',
      type: 'text',
      admin: {
        description: 'Transaction ID from payment processor (e.g., Stripe)',
        condition: (data) => data?.status === 'paid' || data?.status === 'pending',
      },
    },
    {
      name: 'stripePaymentIntentId',
      type: 'text',
      admin: {
        description: 'Stripe Payment Intent ID',
        condition: (data) =>
          data?.status === 'pending' || data?.status === 'open' || data?.status === 'refused',
      },
    },
    {
      name: 'notes',
      type: 'textarea',
      admin: {
        description: 'Internal notes about this payment',
      },
    },
    {
      name: '_actions',
      type: 'text',
      admin: {
        readOnly: true,
        description: 'Payment actions',
        position: 'sidebar',
        condition: () => false, // Hide from forms but show in list
      },
      access: {
        read: () => true, // Always allow reading for display
      },
    },
  ],
  timestamps: true,
  hooks: {
    beforeChange: [
      async ({ data, req, operation }) => {
        // Auto-generate invoice number if not provided
        if (operation === 'create' && !data.invoiceNumber) {
          const payload = req.payload
          const count = await payload.count({
            collection: 'payments' as any,
          })
          data.invoiceNumber = `INV-${String(count.totalDocs + 1).padStart(6, '0')}`
        }
        return data
      },
    ],
  },
}
