import { type NextRequest, NextResponse } from "next/server"

// Mock database - in real app, this would connect to actual database
const mockCars = [
  {
    id: 1,
    make: "Toyota",
    model: "Corolla",
    year: 2023,
    category: "Economy",
    licensePlate: "ECO001",
    color: "White",
    fuelType: "gasoline",
    transmission: "automatic",
    seats: 5,
    dailyRate: 35.0,
    status: "available",
    imageUrl: "/white-toyota-corolla.png",
    features: ["AC", "Bluetooth", "USB Charging"],
  },
  // ... other cars would be here in real implementation
]

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const carId = Number.parseInt(params.id)
  const car = mockCars.find((c) => c.id === carId)

  if (!car) {
    return NextResponse.json({ error: "Car not found" }, { status: 404 })
  }

  return NextResponse.json(car)
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const carId = Number.parseInt(params.id)
    const carIndex = mockCars.findIndex((c) => c.id === carId)

    if (carIndex === -1) {
      return NextResponse.json({ error: "Car not found" }, { status: 404 })
    }

    const updateData = await request.json()
    mockCars[carIndex] = { ...mockCars[carIndex], ...updateData }

    return NextResponse.json(mockCars[carIndex])
  } catch (error) {
    return NextResponse.json({ error: "Failed to update car" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const carId = Number.parseInt(params.id)
  const carIndex = mockCars.findIndex((c) => c.id === carId)

  if (carIndex === -1) {
    return NextResponse.json({ error: "Car not found" }, { status: 404 })
  }

  mockCars.splice(carIndex, 1)

  return NextResponse.json({ message: "Car deleted successfully" })
}
