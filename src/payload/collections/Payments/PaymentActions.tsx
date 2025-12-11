'use client'

import React from 'react'
import { Banner, useDocumentInfo, useForm } from '@payloadcms/ui'
import { PayButton } from './PayButton'
import type { Payment } from '@/payload-types'

export const PaymentActions: React.FC = (props) => {
  const { getFormData } = useForm()
  const formData = getFormData() as unknown as Payment
  console.log('--------> formData: ', formData, props)
  // Only show pay button for open or refused payments
  if (formData?.status === 'open' || formData?.status === 'refused') {
    return (
      <Banner type="warning" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <strong>Payment Required</strong>
            <p style={{ margin: '8px 0 0 0', fontSize: '14px' }}>
              This payment is {formData.status === 'open' ? 'open' : 'refused'}. Please complete the
              payment to continue your subscription.
            </p>
          </div>
          <PayButton />
        </div>
      </Banner>
    )
  }

  if (formData?.status === 'pending') {
    return (
      <Banner type="info" style={{ marginBottom: '20px' }}>
        <div>
          <strong>Payment Pending</strong>
          <p style={{ margin: '8px 0 0 0', fontSize: '14px' }}>
            Your payment is being processed. Please wait for confirmation.
          </p>
        </div>
      </Banner>
    )
  }

  if (formData?.status === 'paid') {
    return (
      <Banner type="success" style={{ marginBottom: '20px' }}>
        <div>
          <strong>Payment Completed</strong>
          <p style={{ margin: '8px 0 0 0', fontSize: '14px' }}>
            This payment has been successfully completed.
            {formData.paidDate && ` Paid on ${new Date(formData.paidDate).toLocaleDateString()}`}
          </p>
        </div>
      </Banner>
    )
  }

  return null
}
