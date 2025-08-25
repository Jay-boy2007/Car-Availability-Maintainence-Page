"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CreditCard, Lock, CheckCircle, AlertCircle } from "lucide-react"

interface PaymentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  bookingDetails: {
    car: {
      make: string
      model: string
      dailyRate: number
    }
    startDate: string
    endDate: string
    pickupLocation: string
    dropoffLocation: string
    totalAmount: number
    days: number
  }
  onPaymentComplete: (paymentData: any) => void
}

export function PaymentDialog({ open, onOpenChange, bookingDetails, onPaymentComplete }: PaymentDialogProps) {
  const [loading, setLoading] = useState(false)
  const [paymentStep, setPaymentStep] = useState<"details" | "processing" | "success" | "error">("details")
  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
    billingAddress: "",
    city: "",
    zipCode: "",
    country: "US",
  })

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ""
    const parts = []

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }

    if (parts.length) {
      return parts.join(" ")
    } else {
      return v
    }
  }

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`
    }
    return v
  }

  const handleInputChange = (field: string, value: string) => {
    let formattedValue = value

    if (field === "cardNumber") {
      formattedValue = formatCardNumber(value)
    } else if (field === "expiryDate") {
      formattedValue = formatExpiryDate(value)
    } else if (field === "cvv") {
      formattedValue = value.replace(/[^0-9]/g, "").substring(0, 4)
    }

    setPaymentData({ ...paymentData, [field]: formattedValue })
  }

  const validateForm = () => {
    return (
      paymentData.cardNumber.replace(/\s/g, "").length >= 13 &&
      paymentData.expiryDate.length === 5 &&
      paymentData.cvv.length >= 3 &&
      paymentData.cardholderName.trim() !== "" &&
      paymentData.billingAddress.trim() !== "" &&
      paymentData.city.trim() !== "" &&
      paymentData.zipCode.trim() !== ""
    )
  }

  const processPayment = async () => {
    setLoading(true)
    setPaymentStep("processing")

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 3000))

      // Mock payment processing - in real app, this would call a payment gateway
      const paymentResult = {
        success: Math.random() > 0.1, // 90% success rate for demo
        transactionId: `TXN_${Date.now()}`,
        amount: bookingDetails.totalAmount,
        currency: "USD",
        paymentMethod: `****${paymentData.cardNumber.slice(-4)}`,
        timestamp: new Date().toISOString(),
      }

      if (paymentResult.success) {
        setPaymentStep("success")
        onPaymentComplete(paymentResult)
      } else {
        setPaymentStep("error")
      }
    } catch (error) {
      console.error("Payment processing error:", error)
      setPaymentStep("error")
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      await processPayment()
    }
  }

  const resetDialog = () => {
    setPaymentStep("details")
    setPaymentData({
      cardNumber: "",
      expiryDate: "",
      cvv: "",
      cardholderName: "",
      billingAddress: "",
      city: "",
      zipCode: "",
      country: "US",
    })
  }

  const handleClose = () => {
    resetDialog()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Complete Your Booking
          </DialogTitle>
          <DialogDescription>Secure payment processing for your car rental</DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Booking Summary */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold">
                    {bookingDetails.car.make} {bookingDetails.car.model}
                  </h4>
                  <p className="text-sm text-muted-foreground">Premium car rental</p>
                </div>

                <Separator />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Pickup Date:</span>
                    <span>{new Date(bookingDetails.startDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Return Date:</span>
                    <span>{new Date(bookingDetails.endDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span>{bookingDetails.days} days</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pickup Location:</span>
                    <span className="text-right">{bookingDetails.pickupLocation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Drop-off Location:</span>
                    <span className="text-right">{bookingDetails.dropoffLocation}</span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Daily Rate:</span>
                    <span>${bookingDetails.car.dailyRate}/day</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Subtotal ({bookingDetails.days} days):</span>
                    <span>${(bookingDetails.days * bookingDetails.car.dailyRate).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxes & Fees:</span>
                    <span>${(bookingDetails.totalAmount * 0.1).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg border-t pt-2">
                    <span>Total Amount:</span>
                    <span className="text-primary">${bookingDetails.totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Form */}
          <div className="space-y-4">
            {paymentStep === "details" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    Payment Details
                  </CardTitle>
                  <CardDescription>Your payment information is secure and encrypted</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="cardholderName">Cardholder Name</Label>
                      <Input
                        id="cardholderName"
                        value={paymentData.cardholderName}
                        onChange={(e) => handleInputChange("cardholderName", e.target.value)}
                        placeholder="John Doe"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input
                        id="cardNumber"
                        value={paymentData.cardNumber}
                        onChange={(e) => handleInputChange("cardNumber", e.target.value)}
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiryDate">Expiry Date</Label>
                        <Input
                          id="expiryDate"
                          value={paymentData.expiryDate}
                          onChange={(e) => handleInputChange("expiryDate", e.target.value)}
                          placeholder="MM/YY"
                          maxLength={5}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvv">CVV</Label>
                        <Input
                          id="cvv"
                          value={paymentData.cvv}
                          onChange={(e) => handleInputChange("cvv", e.target.value)}
                          placeholder="123"
                          maxLength={4}
                          required
                        />
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <Label htmlFor="billingAddress">Billing Address</Label>
                      <Input
                        id="billingAddress"
                        value={paymentData.billingAddress}
                        onChange={(e) => handleInputChange("billingAddress", e.target.value)}
                        placeholder="123 Main Street"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input
                          id="city"
                          value={paymentData.city}
                          onChange={(e) => handleInputChange("city", e.target.value)}
                          placeholder="New York"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="zipCode">ZIP Code</Label>
                        <Input
                          id="zipCode"
                          value={paymentData.zipCode}
                          onChange={(e) => handleInputChange("zipCode", e.target.value)}
                          placeholder="10001"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="country">Country</Label>
                      <Select
                        value={paymentData.country}
                        onValueChange={(value) => handleInputChange("country", value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="US">United States</SelectItem>
                          <SelectItem value="CA">Canada</SelectItem>
                          <SelectItem value="UK">United Kingdom</SelectItem>
                          <SelectItem value="AU">Australia</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex justify-end gap-2 pt-4">
                      <Button type="button" variant="outline" onClick={handleClose}>
                        Cancel
                      </Button>
                      <Button type="submit" disabled={!validateForm() || loading}>
                        <CreditCard className="h-4 w-4 mr-2" />
                        Pay ${bookingDetails.totalAmount.toFixed(2)}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {paymentStep === "processing" && (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
                  <h3 className="text-lg font-semibold mb-2">Processing Payment</h3>
                  <p className="text-muted-foreground text-center">
                    Please wait while we securely process your payment...
                  </p>
                </CardContent>
              </Card>
            )}

            {paymentStep === "success" && (
              <Card className="border-green-200 bg-green-50">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <CheckCircle className="h-16 w-16 text-green-600 mb-4" />
                  <h3 className="text-lg font-semibold text-green-800 mb-2">Payment Successful!</h3>
                  <p className="text-green-700 text-center mb-4">
                    Your booking has been confirmed. You will receive a confirmation email shortly.
                  </p>
                  <Badge variant="outline" className="bg-green-100 text-green-800 border-green-300">
                    Booking Confirmed
                  </Badge>
                  <Button className="mt-4" onClick={handleClose}>
                    Close
                  </Button>
                </CardContent>
              </Card>
            )}

            {paymentStep === "error" && (
              <Card className="border-red-200 bg-red-50">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <AlertCircle className="h-16 w-16 text-red-600 mb-4" />
                  <h3 className="text-lg font-semibold text-red-800 mb-2">Payment Failed</h3>
                  <p className="text-red-700 text-center mb-4">
                    There was an issue processing your payment. Please check your card details and try again.
                  </p>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setPaymentStep("details")}>
                      Try Again
                    </Button>
                    <Button variant="outline" onClick={handleClose}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
