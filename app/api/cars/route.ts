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
  {
    id: 2,
    make: "Honda",
    model: "Civic",
    year: 2023,
    category: "Compact",
    licensePlate: "COM001",
    color: "Black",
    fuelType: "gasoline",
    transmission: "automatic",
    seats: 5,
    dailyRate: 45.0,
    status: "available",
    imageUrl: "/black-honda-civic.png",
    features: ["AC", "Bluetooth", "USB Charging", "Backup Camera"],
  },
  {
    id: 3,
    make: "Toyota",
    model: "Camry",
    year: 2023,
    category: "Mid-size",
    licensePlate: "MID001",
    color: "Gray",
    fuelType: "gasoline",
    transmission: "automatic",
    seats: 5,
    dailyRate: 65.0,
    status: "available",
    imageUrl: "/gray-toyota-camry.png",
    features: ["AC", "Bluetooth", "USB Charging", "Backup Camera", "Lane Assist"],
  },
  {
    id: 4,
    make: "BMW",
    model: "3 Series",
    year: 2023,
    category: "Luxury",
    licensePlate: "LUX001",
    color: "Black",
    fuelType: "gasoline",
    transmission: "automatic",
    seats: 5,
    dailyRate: 150.0,
    status: "available",
    imageUrl: "/black-bmw-3-series-luxury.png",
    features: [
      "AC",
      "Bluetooth",
      "USB Charging",
      "Backup Camera",
      "Heated Seats",
      "Leather Interior",
      "Sunroof",
      "GPS",
    ],
  },
  {
    id: 5,
    make: "Toyota",
    model: "RAV4",
    year: 2023,
    category: "SUV",
    licensePlate: "SUV001",
    color: "Blue",
    fuelType: "gasoline",
    transmission: "automatic",
    seats: 5,
    dailyRate: 95.0,
    status: "available",
    imageUrl: "/blue-toyota-rav4-suv.png",
    features: ["AC", "Bluetooth", "USB Charging", "Backup Camera", "AWD", "Roof Rails"],
  },
  {
    id: 6,
    make: "Ford",
    model: "Mustang",
    year: 2023,
    category: "Sports",
    licensePlate: "SPT001",
    color: "Red",
    fuelType: "gasoline",
    transmission: "manual",
    seats: 4,
    dailyRate: 200.0,
    status: "rented",
    imageUrl: "/red-mustang-sports-car.png",
    features: ["AC", "Bluetooth", "USB Charging", "Backup Camera", "Sport Mode", "Premium Sound"],
  },
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get("category")
  const status = searchParams.get("status")
  const minPrice = searchParams.get("minPrice")
  const maxPrice = searchParams.get("maxPrice")

  let filteredCars = mockCars

  if (category && category !== "all") {
    filteredCars = filteredCars.filter((car) => car.category.toLowerCase() === category.toLowerCase())
  }

  if (status && status !== "all") {
    filteredCars = filteredCars.filter((car) => car.status === status)
  }

  if (minPrice) {
    filteredCars = filteredCars.filter((car) => car.dailyRate >= Number.parseFloat(minPrice))
  }

  if (maxPrice) {
    filteredCars = filteredCars.filter((car) => car.dailyRate <= Number.parseFloat(maxPrice))
  }

  return NextResponse.json(filteredCars)
}

export async function POST(request: NextRequest) {
  try {
    const carData = await request.json()

    // In real app, this would save to database
    const newCar = {
      id: mockCars.length + 1,
      ...carData,
      status: "available",
    }

    mockCars.push(newCar)

    return NextResponse.json(newCar, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create car" }, { status: 500 })
  }
}
