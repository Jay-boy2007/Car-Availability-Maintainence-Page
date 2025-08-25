import { type NextRequest, NextResponse } from "next/server"

// Mock availability data - in real app, this would query the database
const mockUnavailableDates = [
  { carId: 1, date: "2024-01-15" },
  { carId: 1, date: "2024-01-16" },
  { carId: 1, date: "2024-01-17" },
  { carId: 4, date: "2024-01-18" },
  { carId: 4, date: "2024-01-19" },
  { carId: 4, date: "2024-01-20" },
  { carId: 4, date: "2024-01-21" },
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const carId = searchParams.get("carId")
  const startDate = searchParams.get("startDate")
  const endDate = searchParams.get("endDate")

  if (carId && startDate && endDate) {
    // Check availability for specific car and date range
    const unavailableDates = mockUnavailableDates.filter(
      (item) => item.carId === Number.parseInt(carId) && item.date >= startDate && item.date <= endDate,
    )

    return NextResponse.json({
      available: unavailableDates.length === 0,
      unavailableDates: unavailableDates.map((item) => item.date),
    })
  }

  if (carId) {
    // Get all unavailable dates for a specific car
    const unavailableDates = mockUnavailableDates
      .filter((item) => item.carId === Number.parseInt(carId))
      .map((item) => item.date)

    return NextResponse.json({ unavailableDates })
  }

  // Return all availability data
  return NextResponse.json(mockUnavailableDates)
}

export async function POST(request: NextRequest) {
  try {
    const { carId, startDate, endDate, reason = "booked" } = await request.json()

    // Generate date range
    const start = new Date(startDate)
    const end = new Date(endDate)
    const dates = []

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      dates.push({
        carId: Number.parseInt(carId),
        date: d.toISOString().split("T")[0],
        reason,
      })
    }

    // Add to mock unavailable dates
    mockUnavailableDates.push(...dates)

    return NextResponse.json({ message: "Availability updated", dates })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update availability" }, { status: 500 })
  }
}
