"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, CheckCircle } from "lucide-react"
import { PaymentDialog } from "./payment-dialog"

interface Car {
  id: number
  make: string
  model: string
  dailyRate: number
}

interface BookCarDialogProps {
  car: Car
  initialDates?: {
    startDate: string
    endDate: string
  }
  onBookingComplete: () => void
  children: React.ReactNode
}

export function BookCarDialog({ car, initialDates, onBookingComplete, children }: BookCarDialogProps) {
  const [open, setOpen] = useState(false)
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [availability, setAvailability] = useState<{ available: boolean; unavailableDates: string[] } | null>(null)
  const [formData, setFormData] = useState({
    startDate: initialDates?.startDate || "",
    endDate: initialDates?.endDate || "",
    pickupLocation: "Downtown Office",
    dropoffLocation: "Downtown Office",
    specialRequests: "",
  })

  useEffect(() => {
    if (formData.startDate && formData.endDate) {
      checkAvailability()
    }
  }, [formData.startDate, formData.endDate])

  const checkAvailability = async () => {
    try {
      const response = await fetch(
        `/api/availability?carId=${car.id}&startDate=${formData.startDate}&endDate=${formData.endDate}`,
      )
      const data = await response.json()
      setAvailability(data)
    } catch (error) {
      console.error("Failed to check availability:", error)
    }
  }

  const calculateTotal = () => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate)
      const end = new Date(formData.endDate)
      const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
      const subtotal = days > 0 ? days * car.dailyRate : 0
      const taxesAndFees = subtotal * 0.1 // 10% taxes and fees
      return subtotal + taxesAndFees
    }
    return 0
  }

  const getDays = () => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate)
      const end = new Date(formData.endDate)
      return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
    }
    return 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Check availability one more time before proceeding to payment
    const availabilityResponse = await fetch(
      `/api/availability?carId=${car.id}&startDate=${formData.startDate}&endDate=${formData.endDate}`,
    )
    const availabilityData = await availabilityResponse.json()

    if (!availabilityData.available) {
      alert("Sorry, this car is no longer available for the selected dates.")
      return
    }

    // Proceed to payment
    setPaymentOpen(true)
  }

  const handlePaymentComplete = async (paymentData: any) => {
    setLoading(true)

    try {
      const bookingData = {
        carId: car.id,
        userId: 1, // Mock user ID - in real app, get from auth context
        ...formData,
        dailyRate: car.dailyRate,
        paymentData,
      }

      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      })

      if (response.ok) {
        // Update availability
        await fetch("/api/availability", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            carId: car.id,
            startDate: formData.startDate,
            endDate: formData.endDate,
            reason: "booked",
          }),
        })

        // Reset forms and close dialogs
        setPaymentOpen(false)
        setOpen(false)
        setFormData({
          startDate: "",
          endDate: "",
          pickupLocation: "Downtown Office",
          dropoffLocation: "Downtown Office",
          specialRequests: "",
        })
        onBookingComplete()
      }
    } catch (error) {
      console.error("Failed to create booking:", error)
      alert("Failed to create booking. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const isFormValid = () => {
    return (
      formData.startDate &&
      formData.endDate &&
      formData.pickupLocation &&
      formData.dropoffLocation &&
      availability?.available &&
      getDays() > 0
    )
  }

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>{children}</DialogTrigger>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              Book {car.make} {car.model}
            </DialogTitle>
            <DialogDescription>Fill in your rental details to proceed with booking</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Pickup Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate">Return Date</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  min={formData.startDate || new Date().toISOString().split("T")[0]}
                  required
                />
              </div>
            </div>

            {/* Availability Status */}
            {formData.startDate && formData.endDate && availability && (
              <Alert className={availability.available ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}>
                {availability.available ? (
                  <CheckCircle className="h-4 w-4 text-green-600" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-red-600" />
                )}
                <AlertDescription className={availability.available ? "text-green-800" : "text-red-800"}>
                  {availability.available
                    ? "✓ Car is available for selected dates"
                    : "✗ Car is not available for selected dates"}
                </AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="pickupLocation">Pickup Location</Label>
              <Input
                id="pickupLocation"
                value={formData.pickupLocation}
                onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dropoffLocation">Drop-off Location</Label>
              <Input
                id="dropoffLocation"
                value={formData.dropoffLocation}
                onChange={(e) => setFormData({ ...formData, dropoffLocation: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="specialRequests">Special Requests (Optional)</Label>
              <Textarea
                id="specialRequests"
                value={formData.specialRequests}
                onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                placeholder="Any special requirements or requests..."
              />
            </div>

            {calculateTotal() > 0 && (
              <div className="bg-muted p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Rental Summary:</span>
                </div>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span>{getDays()} days</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Daily Rate:</span>
                    <span>${car.dailyRate}/day</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>${(getDays() * car.dailyRate).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxes & Fees:</span>
                    <span>${(getDays() * car.dailyRate * 0.1).toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-1 mt-2">
                    <div className="flex justify-between font-semibold text-foreground">
                      <span>Total Amount:</span>
                      <span className="text-2xl text-primary">${calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={loading}>
                Cancel
              </Button>
              <Button type="submit" disabled={!isFormValid() || loading}>
                {loading ? "Processing..." : "Proceed to Payment"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <PaymentDialog
        open={paymentOpen}
        onOpenChange={setPaymentOpen}
        bookingDetails={{
          car,
          startDate: formData.startDate,
          endDate: formData.endDate,
          pickupLocation: formData.pickupLocation,
          dropoffLocation: formData.dropoffLocation,
          totalAmount: calculateTotal(),
          days: getDays(),
        }}
        onPaymentComplete={handlePaymentComplete}
      />
    </>
  )
}
