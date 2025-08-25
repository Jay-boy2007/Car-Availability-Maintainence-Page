import { type NextRequest, NextResponse } from "next/server"

// Mock payment processing - in real app, this would integrate with Stripe, PayPal, etc.
export async function POST(request: NextRequest) {
  try {
    const paymentData = await request.json()

    // Simulate payment processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock payment validation
    const isValidCard = paymentData.cardNumber && paymentData.cardNumber.replace(/\s/g, "").length >= 13
    const isValidExpiry = paymentData.expiryDate && paymentData.expiryDate.match(/^\d{2}\/\d{2}$/)
    const isValidCvv = paymentData.cvv && paymentData.cvv.length >= 3

    if (!isValidCard || !isValidExpiry || !isValidCvv) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid payment details",
        },
        { status: 400 },
      )
    }

    // Simulate random payment failures (10% failure rate for demo)
    const paymentSuccess = Math.random() > 0.1

    if (paymentSuccess) {
      const paymentResult = {
        success: true,
        transactionId: `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        amount: paymentData.amount,
        currency: "USD",
        paymentMethod: `****${paymentData.cardNumber.slice(-4)}`,
        timestamp: new Date().toISOString(),
        status: "completed",
      }

      return NextResponse.json(paymentResult)
    } else {
      return NextResponse.json(
        {
          success: false,
          error: "Payment declined by bank",
          errorCode: "DECLINED",
        },
        { status: 402 },
      )
    }
  } catch (error) {
    console.error("Payment processing error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Payment processing failed",
      },
      { status: 500 },
    )
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const transactionId = searchParams.get("transactionId")

  if (transactionId) {
    // Mock transaction lookup
    const transaction = {
      transactionId,
      amount: 175.0,
      currency: "USD",
      status: "completed",
      timestamp: new Date().toISOString(),
      paymentMethod: "****1234",
    }

    return NextResponse.json(transaction)
  }

  return NextResponse.json({ error: "Transaction ID required" }, { status: 400 })
}
