import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { NextResponse } from 'next/server'
import { headers } from 'next/headers'

export async function POST(request: Request): Promise<Response> {
  try {
    const payload = await getPayload({ config: configPromise })
    const requestHeaders = await headers()
    
    // Authenticate user
    const { user } = await payload.auth({ headers: requestHeaders })
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 },
      )
    }

    const body = await request.json()
    const { paymentId, amount, currency = 'usd' } = body

    if (!paymentId || !amount) {
      return NextResponse.json(
        { error: 'Payment ID and amount are required' },
        { status: 400 },
      )
    }

    // Get the payment document
    const payment = await payload.findByID({
      collection: 'payments',
      id: paymentId,
    })

    // Verify user owns this payment (unless admin)
    if (user.role !== 'admin' && payment.user !== user.id) {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 },
      )
    }

    // Verify payment can be paid
    if (payment.status !== 'open' && payment.status !== 'refused') {
      return NextResponse.json(
        { error: 'Only open or refused payments can be paid' },
        { status: 400 },
      )
    }

    // In a real implementation, you would integrate with Stripe here
    // For now, we'll return a mock payment intent
    // You'll need to install @stripe/stripe-js and stripe packages
    
    // Example Stripe integration (commented out - requires Stripe setup):
    /*
    const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY)
    
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount,
      currency: currency,
      metadata: {
        paymentId: paymentId.toString(),
        userId: user.id.toString(),
      },
    })
    */

    // Mock response for now
    const mockPaymentIntentId = `pi_mock_${Date.now()}`
    const mockClientSecret = `pi_mock_${Date.now()}_secret`

    // Update payment with pending status and payment intent ID
    await payload.update({
      collection: 'payments',
      id: paymentId,
      data: {
        status: 'pending',
        stripePaymentIntentId: mockPaymentIntentId,
      },
    })

    return NextResponse.json({
      paymentIntentId: mockPaymentIntentId,
      clientSecret: mockClientSecret,
      // In production, you would return a Stripe Checkout URL:
      // checkoutUrl: session.url
    })
  } catch (error) {
    console.error('Error creating payment intent:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    )
  }
}

