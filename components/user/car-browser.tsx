"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Users, Fuel, Settings, Star } from "lucide-react"
import { BookCarDialog } from "@/components/user/book-car-dialog"

interface Car {
  id: number
  make: string
  model: string
  year: number
  category: string
  color: string
  fuelType: string
  transmission: string
  seats: number
  dailyRate: number
  status: string
  imageUrl: string
  features: string[]
}

interface CarBrowserProps {
  onBookingRequest: () => void
}

export function CarBrowser({ onBookingRequest }: CarBrowserProps) {
  const [cars, setCars] = useState<Car[]>([])
  const [filteredCars, setFilteredCars] = useState<Car[]>([])
  const [filters, setFilters] = useState({
    category: "all",
    minPrice: "",
    maxPrice: "",
    transmission: "all",
    fuelType: "all",
  })
  const [selectedCar, setSelectedCar] = useState<Car | null>(null)

  useEffect(() => {
    fetchCars()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [cars, filters])

  const fetchCars = async () => {
    try {
      const response = await fetch("/api/cars?status=available")
      const data = await response.json()
      setCars(data)
    } catch (error) {
      console.error("Failed to fetch cars:", error)
    }
  }

  const applyFilters = () => {
    let filtered = cars.filter((car) => car.status === "available")

    if (filters.category !== "all") {
      filtered = filtered.filter((car) => car.category.toLowerCase() === filters.category.toLowerCase())
    }

    if (filters.transmission !== "all") {
      filtered = filtered.filter((car) => car.transmission === filters.transmission)
    }

    if (filters.fuelType !== "all") {
      filtered = filtered.filter((car) => car.fuelType === filters.fuelType)
    }

    if (filters.minPrice) {
      filtered = filtered.filter((car) => car.dailyRate >= Number.parseFloat(filters.minPrice))
    }

    if (filters.maxPrice) {
      filtered = filtered.filter((car) => car.dailyRate <= Number.parseFloat(filters.maxPrice))
    }

    setFilteredCars(filtered)
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      Economy: "bg-green-100 text-green-800",
      Compact: "bg-blue-100 text-blue-800",
      "Mid-size": "bg-purple-100 text-purple-800",
      "Full-size": "bg-orange-100 text-orange-800",
      Luxury: "bg-yellow-100 text-yellow-800",
      SUV: "bg-red-100 text-red-800",
      Van: "bg-gray-100 text-gray-800",
      Sports: "bg-pink-100 text-pink-800",
    }
    return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filter Cars</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Category</label>
              <Select value={filters.category} onValueChange={(value) => setFilters({ ...filters, category: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="economy">Economy</SelectItem>
                  <SelectItem value="compact">Compact</SelectItem>
                  <SelectItem value="mid-size">Mid-size</SelectItem>
                  <SelectItem value="luxury">Luxury</SelectItem>
                  <SelectItem value="suv">SUV</SelectItem>
                  <SelectItem value="sports">Sports</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Transmission</label>
              <Select
                value={filters.transmission}
                onValueChange={(value) => setFilters({ ...filters, transmission: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="automatic">Automatic</SelectItem>
                  <SelectItem value="manual">Manual</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Fuel Type</label>
              <Select value={filters.fuelType} onValueChange={(value) => setFilters({ ...filters, fuelType: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="gasoline">Gasoline</SelectItem>
                  <SelectItem value="diesel">Diesel</SelectItem>
                  <SelectItem value="electric">Electric</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Min Price</label>
              <Input
                type="number"
                placeholder="$0"
                value={filters.minPrice}
                onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Max Price</label>
              <Input
                type="number"
                placeholder="$500"
                value={filters.maxPrice}
                onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          {filteredCars.length} car{filteredCars.length !== 1 ? "s" : ""} available
        </h3>
        <Select defaultValue="price-low">
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="rating">Highest Rated</SelectItem>
            <SelectItem value="newest">Newest First</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Car Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCars.map((car) => (
          <Card key={car.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-video relative">
              <img
                src={car.imageUrl || "/placeholder.svg"}
                alt={`${car.make} ${car.model}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 left-2">
                <Badge className={getCategoryColor(car.category)}>{car.category}</Badge>
              </div>
              <div className="absolute top-2 right-2">
                <div className="flex items-center gap-1 bg-white/90 rounded px-2 py-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-medium">4.8</span>
                </div>
              </div>
            </div>

            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">
                  {car.make} {car.model}
                </CardTitle>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">${car.dailyRate}</div>
                  <div className="text-xs text-muted-foreground">per day</div>
                </div>
              </div>
              <CardDescription>{car.year}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span>{car.seats} seats</span>
                </div>
                <div className="flex items-center gap-2">
                  <Fuel className="h-4 w-4 text-muted-foreground" />
                  <span className="capitalize">{car.fuelType}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Settings className="h-4 w-4 text-muted-foreground" />
                  <span className="capitalize">{car.transmission}</span>
                </div>
                <div className="flex items-center gap-2">
                  {/* Car icon removed to avoid redeclaration */}
                  <span>{car.color}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {car.features.slice(0, 3).map((feature) => (
                  <Badge key={feature} variant="outline" className="text-xs">
                    {feature}
                  </Badge>
                ))}
                {car.features.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{car.features.length - 3} more
                  </Badge>
                )}
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 bg-transparent">
                  View Details
                </Button>
                <BookCarDialog car={car} onBookingComplete={onBookingRequest}>
                  <Button className="flex-1">Book Now</Button>
                </BookCarDialog>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCars.length === 0 && (
        <div className="text-center py-12">
          {/* Car icon removed to avoid redeclaration */}
          <h3 className="text-lg font-semibold text-foreground mb-2">No cars found</h3>
          <p className="text-muted-foreground">Try adjusting your filters to see more options.</p>
        </div>
      )}
    </div>
  )
}
