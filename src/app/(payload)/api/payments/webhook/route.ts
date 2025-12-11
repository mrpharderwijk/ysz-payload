import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { NextResponse } from 'next/server'
import { headers } from 'next/headers'

// This endpoint handles webhooks from payment processors (e.g., Stripe)
// In production, you should verify the webhook signature
export async function POST(request: Request): Promise<Response> {
  try {
    const payload = await getPayload({ config: configPromise })
    const body = await request.json()

    // In production with Stripe, you would verify the webhook signature:
    /*
    const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY)
    const signature = headers().get('stripe-signature')
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
    
    let event
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch (err) {
      return NextResponse.json(
        { error: 'Webhook signature verification failed' },
        { status: 400 },
      )
    }
    */

    // Handle different webhook events
    // For Stripe, you would handle events like:
    // - payment_intent.succeeded
    // - payment_intent.payment_failed
    // - payment_intent.canceled

    const { type, data } = body

    if (type === 'payment_intent.succeeded') {
      const paymentIntent = data.object
      const paymentId = paymentIntent.metadata?.paymentId

      if (paymentId) {
        await payload.update({
          collection: 'payments',
          id: parseInt(paymentId),
          data: {
            status: 'paid',
            paidDate: new Date().toISOString(),
            transactionId: paymentIntent.id,
            paymentMethod: 'card',
          },
        })
      }
    } else if (type === 'payment_intent.payment_failed') {
      const paymentIntent = data.object
      const paymentId = paymentIntent.metadata?.paymentId

      if (paymentId) {
        await payload.update({
          collection: 'payments',
          id: parseInt(paymentId),
          data: {
            status: 'refused',
          },
        })
      }
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Error processing webhook:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    )
  }
}

