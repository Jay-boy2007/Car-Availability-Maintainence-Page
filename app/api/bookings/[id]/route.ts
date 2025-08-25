import { type NextRequest, NextResponse } from "next/server"

// Mock bookings database - in real app, this would connect to actual database
const mockBookings = [
  {
    id: 1,
    userId: 1,
    carId: 1,
    startDate: "2024-01-15",
    endDate: "2024-01-20",
    pickupLocation: "Downtown Office",
    dropoffLocation: "Downtown Office",
    totalAmount: 175.0,
    status: "confirmed",
    paymentStatus: "paid",
    specialRequests: "",
    createdAt: "2024-01-10T10:00:00Z",
  },
  {
    id: 2,
    userId: 2,
    carId: 4,
    startDate: "2024-01-18",
    endDate: "2024-01-22",
    pickupLocation: "Airport Terminal",
    dropoffLocation: "Hotel District",
    totalAmount: 600.0,
    status: "active",
    paymentStatus: "paid",
    specialRequests: "Need GPS navigation",
    createdAt: "2024-01-12T14:30:00Z",
  },
]

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const bookingId = Number.parseInt(params.id)
  const booking = mockBookings.find((b) => b.id === bookingId)

  if (!booking) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 })
  }

  return NextResponse.json(booking)
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const bookingId = Number.parseInt(params.id)
    const bookingIndex = mockBookings.findIndex((b) => b.id === bookingId)

    if (bookingIndex === -1) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 })
    }

    const updateData = await request.json()
    mockBookings[bookingIndex] = { ...mockBookings[bookingIndex], ...updateData }

    return NextResponse.json(mockBookings[bookingIndex])
  } catch (error) {
    return NextResponse.json({ error: "Failed to update booking" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const bookingId = Number.parseInt(params.id)
  const bookingIndex = mockBookings.findIndex((b) => b.id === bookingId)

  if (bookingIndex === -1) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 })
  }

  // Mark as cancelled instead of deleting
  mockBookings[bookingIndex].status = "cancelled"

  return NextResponse.json({ message: "Booking cancelled successfully", booking: mockBookings[bookingIndex] })
}
