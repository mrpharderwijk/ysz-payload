'use client'

import React, { useState } from 'react'
import { useCellProps } from '@payloadcms/ui'
import { Button } from '@payloadcms/ui'

export const PaymentActionsCell: React.FC = (props) => {
  console.log('--------> props: ', props)
  const cellProps = useCellProps()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Get the row data which contains the full payment document
  const rowData = cellProps?.rowData as any
  const paymentId = rowData?.id
  const status = rowData?.status

  // Only show pay button for open or refused payments
  if (!paymentId || (status !== 'open' && status !== 'refused')) {
    return null
  }

  const handlePay = async () => {
    if (!paymentId || !rowData) return

    setIsLoading(true)
    setError(null)

    try {
      // Create payment intent
      const response = await fetch('/api/payments/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          paymentId: paymentId,
          amount: rowData.amount,
          currency: rowData.currency || 'usd',
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create payment intent')
      }

      // Reload the page to show updated status
      if (data.clientSecret) {
        window.location.reload()
        if (data.checkoutUrl) {
          window.open(data.checkoutUrl, '_blank')
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setIsLoading(false)
    }
  }

  return (
    <div>
      {error && <div style={{ color: 'red', marginBottom: '4px', fontSize: '12px' }}>{error}</div>}
      <Button onClick={handlePay} disabled={isLoading} buttonStyle="primary" size="small">
        {isLoading ? 'Processing...' : 'Pay Now'}
      </Button>
    </div>
  )
}
