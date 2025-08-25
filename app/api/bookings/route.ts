import { type NextRequest, NextResponse } from "next/server"

// Mock bookings database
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
    createdAt: "2024-01-12T14:30:00Z",
  },
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get("userId")
  const status = searchParams.get("status")

  let filteredBookings = mockBookings

  if (userId) {
    filteredBookings = filteredBookings.filter((booking) => booking.userId === Number.parseInt(userId))
  }

  if (status && status !== "all") {
    filteredBookings = filteredBookings.filter((booking) => booking.status === status)
  }

  return NextResponse.json(filteredBookings)
}

export async function POST(request: NextRequest) {
  try {
    const bookingData = await request.json()

    // Calculate total amount based on dates and car rate
    const startDate = new Date(bookingData.startDate)
    const endDate = new Date(bookingData.endDate)
    const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))

    const newBooking = {
      id: mockBookings.length + 1,
      ...bookingData,
      totalAmount: days * bookingData.dailyRate,
      status: "pending",
      paymentStatus: "pending",
      createdAt: new Date().toISOString(),
    }

    mockBookings.push(newBooking)

    return NextResponse.json(newBooking, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 })
  }
}
