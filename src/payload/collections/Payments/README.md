# Payments Collection

This collection manages subscription payments and invoices for website owners using PayloadCMS.

## Features

- **Payment Management**: View all payments (past and current)
- **Payment Status Tracking**: Track payments with statuses: `open`, `pending`, `paid`, `refused`
- **User-Specific Access**: Users can only view and pay their own payments
- **Admin Control**: Admins can view all payments and create new invoices
- **Payment Processing**: Integration points for payment processors (Stripe ready)

## Collection Fields

- `invoiceNumber`: Unique invoice identifier (auto-generated)
- `user`: Relationship to the user who owns this payment
- `amount`: Payment amount in cents
- `currency`: Payment currency (USD, EUR, GBP)
- `status`: Current payment status
- `dueDate`: When payment is due
- `paidDate`: When payment was completed (if paid)
- `description`: Description of what the payment is for
- `paymentMethod`: Method used for payment
- `transactionId`: Transaction ID from payment processor
- `stripePaymentIntentId`: Stripe Payment Intent ID
- `notes`: Internal notes

## Access Control

- **View**: Users can only see their own payments. Admins can see all.
- **Create**: Only admins can create payments (invoices)
- **Update**: Users can update their own payments only if status is `open` or `refused` (to initiate payment)
- **Delete**: Only admins can delete payments

## Admin UI Components

- **PaymentStatusCell**: Custom cell component showing colored status badges
- **PaymentActions**: Banner component showing payment status and "Pay Now" button for open/refused payments
- **PayButton**: Button component that initiates payment processing

## API Endpoints

### POST `/api/payments/create-payment-intent`
Creates a payment intent for processing. Requires authentication.

**Request Body:**
```json
{
  "paymentId": 1,
  "amount": 10000,
  "currency": "usd"
}
```

**Response:**
```json
{
  "paymentIntentId": "pi_...",
  "clientSecret": "pi_..._secret"
}
```

### PATCH `/api/payments/[id]`
Updates a payment record. Users can only update their own payments.

### POST `/api/payments/webhook`
Webhook endpoint for payment processor callbacks (e.g., Stripe webhooks).

## Stripe Integration

The payment processing endpoints include commented-out Stripe integration code. To enable:

1. Install Stripe packages:
   ```bash
   pnpm add stripe @stripe/stripe-js
   ```

2. Add environment variables:
   ```
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```

3. Uncomment and configure the Stripe code in:
   - `/api/payments/create-payment-intent/route.ts`
   - `/api/payments/webhook/route.ts`

4. Update the `PayButton` component to use Stripe Checkout or Stripe Elements for the payment UI.

## Usage

1. **Creating an Invoice** (Admin only):
   - Navigate to Payments collection in admin panel
   - Click "Create New"
   - Fill in user, amount, currency, due date, and description
   - Invoice number is auto-generated
   - Status defaults to "open"

2. **Paying an Invoice** (User):
   - Navigate to Payments collection
   - Find your open or refused payment
   - Click to view details
   - Click "Pay Now" button
   - Complete payment through payment processor

3. **Viewing Payment History**:
   - All payments are visible in the Payments collection
   - Filter by status, user, or date
   - View payment details including transaction IDs and payment dates

