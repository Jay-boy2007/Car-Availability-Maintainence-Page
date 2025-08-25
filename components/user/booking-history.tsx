"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, MapPin, Car, DollarSign, Clock } from "lucide-react"

interface Booking {
  id: number
  carId: number
  startDate: string
  endDate: string
  pickupLocation: string
  dropoffLocation: string
  totalAmount: number
  status: string
  paymentStatus: string
  createdAt: string
}

interface BookingHistoryProps {
  bookings: Booking[]
  onUpdate: () => void
}

export function BookingHistory({ bookings, onUpdate }: BookingHistoryProps) {
  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { variant: "secondary" as const, label: "Pending", color: "text-yellow-600" },
      confirmed: { variant: "default" as const, label: "Confirmed", color: "text-blue-600" },
      active: { variant: "default" as const, label: "Active", color: "text-green-600" },
      completed: { variant: "outline" as const, label: "Completed", color: "text-gray-600" },
      cancelled: { variant: "destructive" as const, label: "Cancelled", color: "text-red-600" },
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending
    return (
      <Badge variant={config.variant} className="capitalize">
        {config.label}
      </Badge>
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const calculateDays = (startDate: string, endDate: string) => {
    const start = new Date(startDate)
    const end = new Date(endDate)
    return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
  }

  const upcomingBookings = bookings.filter((booking) => booking.status === "confirmed" || booking.status === "pending")
  const pastBookings = bookings.filter((booking) => booking.status === "completed" || booking.status === "cancelled")
  const activeBookings = bookings.filter((booking) => booking.status === "active")

  return (
    <div className="space-y-6">
      {/* Active Bookings */}
      {activeBookings.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Active Rentals</h3>
          <div className="grid gap-4">
            {activeBookings.map((booking) => (
              <Card key={booking.id} className="border-primary/20 bg-primary/5">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Booking #{booking.id}</CardTitle>
                    {getStatusBadge(booking.status)}
                  </div>
                  <CardDescription>Currently active rental</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-primary" />
                      <div>
                        <div className="font-medium">
                          {formatDate(booking.startDate)} - {formatDate(booking.endDate)}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {calculateDays(booking.startDate, booking.endDate)} days
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 text-primary" />
                      <div>
                        <div className="font-medium">{booking.pickupLocation}</div>
                        {booking.dropoffLocation !== booking.pickupLocation && (
                          <div className="text-sm text-muted-foreground">→ {booking.dropoffLocation}</div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-green-600" />
                      <span className="font-semibold text-green-600">${booking.totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        Contact Support
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Bookings */}
      {upcomingBookings.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Upcoming Bookings</h3>
          <div className="grid gap-4">
            {upcomingBookings.map((booking) => (
              <Card key={booking.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Booking #{booking.id}</CardTitle>
                    {getStatusBadge(booking.status)}
                  </div>
                  <CardDescription>Scheduled for {formatDate(booking.startDate)}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">
                          {formatDate(booking.startDate)} - {formatDate(booking.endDate)}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {calculateDays(booking.startDate, booking.endDate)} days
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{booking.pickupLocation}</div>
                        {booking.dropoffLocation !== booking.pickupLocation && (
                          <div className="text-sm text-muted-foreground">→ {booking.dropoffLocation}</div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-green-600" />
                      <span className="font-semibold text-green-600">${booking.totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Modify Booking
                      </Button>
                      <Button variant="destructive" size="sm">
                        Cancel
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Past Bookings */}
      {pastBookings.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Booking History</h3>
          <div className="grid gap-4">
            {pastBookings.map((booking) => (
              <Card key={booking.id} className="opacity-75">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Booking #{booking.id}</CardTitle>
                    {getStatusBadge(booking.status)}
                  </div>
                  <CardDescription>{formatDate(booking.createdAt)}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">
                          {formatDate(booking.startDate)} - {formatDate(booking.endDate)}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {calculateDays(booking.startDate, booking.endDate)} days
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{booking.pickupLocation}</div>
                        {booking.dropoffLocation !== booking.pickupLocation && (
                          <div className="text-sm text-muted-foreground">→ {booking.dropoffLocation}</div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">${booking.totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        View Receipt
                      </Button>
                      {booking.status === "completed" && (
                        <Button variant="outline" size="sm">
                          Book Again
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {bookings.length === 0 && (
        <div className="text-center py-12">
          <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No bookings yet</h3>
          <p className="text-muted-foreground mb-4">Start exploring our fleet to make your first booking.</p>
          <Button>
            <Car className="h-4 w-4 mr-2" />
            Browse Cars
          </Button>
        </div>
      )}
    </div>
  )
}
