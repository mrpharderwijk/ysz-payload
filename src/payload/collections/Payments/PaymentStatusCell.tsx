'use client'

import React from 'react'
import { useCellProps } from '@payloadcms/ui'

export const PaymentStatusCell: React.FC<{ cellData: string }> = (props) => {
  // cellData contains the field value directly
  const status = (props?.cellData as string) ?? 'unknown'

  const statusColors: Record<string, { color: string; bgColor: string }> = {
    open: { color: '#d97706', bgColor: '#fef3c7' },
    pending: { color: '#2563eb', bgColor: '#dbeafe' },
    paid: { color: '#059669', bgColor: '#d1fae5' },
    refused: { color: '#dc2626', bgColor: '#fee2e2' },
  }

  const style = statusColors[status] || { color: '#6b7280', bgColor: '#f3f4f6' }

  return (
    <span
      style={{
        padding: '4px 8px',
        borderRadius: '4px',
        fontSize: '12px',
        fontWeight: '500',
        textTransform: 'uppercase',
        color: style.color,
        backgroundColor: style.bgColor,
      }}
    >
      {status}
    </span>
  )
}
