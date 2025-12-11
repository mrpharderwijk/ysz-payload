'use client'

import React, { useState } from 'react'
import { Button, useDocumentInfo, useForm } from '@payloadcms/ui'
import type { Payment } from '@/payload-types'

export const PayButton: React.FC = () => {
  const { id } = useDocumentInfo()
  const { getFormData } = useForm()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handlePay = async () => {
    if (!id) return

    setIsLoading(true)
    setError(null)

    try {
      const formData = getFormData()
      const payment = formData as unknown as Payment

      // Only allow payment for open or refused payments
      if (payment.status !== 'open' && payment.status !== 'refused') {
        setError('Only open or refused payments can be paid')
        setIsLoading(false)
        return
      }

      // Create payment intent
      const response = await fetch('/api/payments/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // Include cookies for authentication
        body: JSON.stringify({
          paymentId: id,
          amount: payment.amount,
          currency: payment.currency || 'usd',
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create payment intent')
      }

      // Redirect to Stripe Checkout or handle payment
      if (data.clientSecret) {
        // The payment has already been updated to 'pending' status by the create-payment-intent endpoint
        // Reload the page to show updated status
        window.location.reload()

        // In a real implementation, you would redirect to Stripe Checkout
        // or open a Stripe Elements modal here
        if (data.checkoutUrl) {
          window.open(data.checkoutUrl, '_blank')
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      {error && (
        <div style={{ color: 'red', marginBottom: '8px' }}>
          {error}
        </div>
      )}
      <Button
        onClick={handlePay}
        disabled={isLoading}
        buttonStyle="primary"
      >
        {isLoading ? 'Processing...' : 'Pay Now'}
      </Button>
    </div>
  )
}

