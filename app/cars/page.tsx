"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CarIcon, CalendarIcon, MapPin, Users, Fuel, Settings, Star, Filter } from "lucide-react"
import { format } from "date-fns"
import { BookCarDialog } from "@/components/user/book-car-dialog"
import Link from "next/link"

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

export default function CarsPage() {
  const [cars, setCars] = useState<Car[]>([])
  const [filteredCars, setFilteredCars] = useState<Car[]>([])
  const [filters, setFilters] = useState({
    category: "all",
    minPrice: "",
    maxPrice: "",
    transmission: "all",
    fuelType: "all",
    seats: "all",
    pickupDate: undefined as Date | undefined,
    returnDate: undefined as Date | undefined,
    location: "",
  })
  const [sortBy, setSortBy] = useState("price-low")
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    fetchCars()
  }, [])

  useEffect(() => {
    applyFiltersAndSort()
  }, [cars, filters, sortBy])

  const fetchCars = async () => {
    try {
      const response = await fetch("/api/cars?status=available")
      const data = await response.json()
      setCars(data)
    } catch (error) {
      console.error("Failed to fetch cars:", error)
    }
  }

  const applyFiltersAndSort = () => {
    let filtered = cars.filter((car) => car.status === "available")

    // Apply filters
    if (filters.category !== "all") {
      filtered = filtered.filter((car) => car.category.toLowerCase() === filters.category.toLowerCase())
    }

    if (filters.transmission !== "all") {
      filtered = filtered.filter((car) => car.transmission === filters.transmission)
    }

    if (filters.fuelType !== "all") {
      filtered = filtered.filter((car) => car.fuelType === filters.fuelType)
    }

    if (filters.seats !== "all") {
      filtered = filtered.filter((car) => car.seats >= Number.parseInt(filters.seats))
    }

    if (filters.minPrice) {
      filtered = filtered.filter((car) => car.dailyRate >= Number.parseFloat(filters.minPrice))
    }

    if (filters.maxPrice) {
      filtered = filtered.filter((car) => car.dailyRate <= Number.parseFloat(filters.maxPrice))
    }

    // Apply sorting
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.dailyRate - b.dailyRate)
        break
      case "price-high":
        filtered.sort((a, b) => b.dailyRate - a.dailyRate)
        break
      case "rating":
        // Mock rating sort - in real app would use actual ratings
        filtered.sort((a, b) => b.id - a.id)
        break
      case "newest":
        filtered.sort((a, b) => b.year - a.year)
        break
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
    <div className="min-h-[50vh] bg-cover bg-center bg-blue-800">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Link href="/" className="flex items-center gap-2">
                <CarIcon className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-bold text-foreground font-sans">CarRental Pro</h1>
              </Link>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/cars" className="text-primary font-medium">
                Cars
              </Link>
              <Link href="/about" className="text-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </nav>
            <div className="flex items-center gap-4">
              <Link href="/auth/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link href="/dashboard">
                <Button>Dashboard</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-amber-50 mb-4">Find Your Perfect Car</h1>
          <p className="text-xl text-amber-50">Choose from our premium fleet of vehicles</p>
        </div>

        {/* Quick Search Bar */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Pickup Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {filters.pickupDate ? format(filters.pickupDate, "PPP") : "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={filters.pickupDate}
                      onSelect={(date) => setFilters({ ...filters, pickupDate: date })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Return Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {filters.returnDate ? format(filters.returnDate, "PPP") : "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={filters.returnDate}
                      onSelect={(date) => setFilters({ ...filters, returnDate: date })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Location</label>
                <Input
                  placeholder="Enter pickup location"
                  value={filters.location}
                  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">&nbsp;</label>
                <Button className="w-full">
                  <CarIcon className="mr-2 h-4 w-4" />
                  Search Cars
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className={`${showFilters ? "block" : "hidden"} lg:block w-full lg:w-80 space-y-6`}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category</label>
                  <Select
                    value={filters.category}
                    onValueChange={(value) => setFilters({ ...filters, category: value })}
                  >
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
                  <label className="text-sm font-medium">Price Range</label>
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={filters.minPrice}
                      onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      value={filters.maxPrice}
                      onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                    />
                  </div>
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
                  <Select
                    value={filters.fuelType}
                    onValueChange={(value) => setFilters({ ...filters, fuelType: value })}
                  >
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
                  <label className="text-sm font-medium">Minimum Seats</label>
                  <Select value={filters.seats} onValueChange={(value) => setFilters({ ...filters, seats: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any</SelectItem>
                      <SelectItem value="2">2+ seats</SelectItem>
                      <SelectItem value="4">4+ seats</SelectItem>
                      <SelectItem value="5">5+ seats</SelectItem>
                      <SelectItem value="7">7+ seats</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() =>
                    setFilters({
                      category: "all",
                      minPrice: "",
                      maxPrice: "",
                      transmission: "all",
                      fuelType: "all",
                      seats: "all",
                      pickupDate: undefined,
                      returnDate: undefined,
                      location: "",
                    })
                  }
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1 space-y-6">
            {/* Results Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h2 className="text-xl font-semibold text-amber-50">
                  {filteredCars.length} car{filteredCars.length !== 1 ? "s" : ""} available
                </h2>
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden bg-transparent"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48 text-blue-700 bg-primary-foreground">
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
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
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
                        <MapPin className="h-4 w-4 text-muted-foreground" />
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
                      <BookCarDialog
                        car={car}
                        initialDates={{
                          startDate: filters.pickupDate ? format(filters.pickupDate, "yyyy-MM-dd") : "",
                          endDate: filters.returnDate ? format(filters.returnDate, "yyyy-MM-dd") : "",
                        }}
                        onBookingComplete={() => {}}
                      >
                        <Button className="flex-1">Book Now</Button>
                      </BookCarDialog>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredCars.length === 0 && (
              <div className="text-center py-12">
                <CarIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No cars found</h3>
                <p className="text-muted-foreground">Try adjusting your filters to see more options.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
