"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Car, Calendar, Clock, MapPin, CreditCard } from "lucide-react"
import { UserLayout } from "@/components/user/user-layout"
import { CarBrowser } from "@/components/user/car-browser"
import { BookingHistory } from "@/components/user/booking-history"
import { ProfileSettings } from "@/components/user/profile-settings"
import { PaymentHistory } from "@/components/user/payment-history"

export default function UserDashboard() {
  const [user, setUser] = useState<any>(null)
  const [bookings, setBookings] = useState([])
  const [stats, setStats] = useState({
    activeBookings: 0,
    completedBookings: 0,
    totalSpent: 0,
    upcomingBookings: 0,
  })

  useEffect(() => {
    // Get user data
    const userData = localStorage.getItem("user")
    if (userData) {
      const parsedUser = JSON.parse(userData)
      setUser(parsedUser)
      fetchUserData(parsedUser.id || 1) // Mock user ID
    }
  }, [])

  const fetchUserData = async (userId: number) => {
    try {
      // Fetch user bookings
      const bookingsResponse = await fetch(`/api/bookings?userId=${userId}`)
      const bookingsData = await bookingsResponse.json()
      setBookings(bookingsData)

      // Calculate stats
      const activeBookings = bookingsData.filter((booking: any) => booking.status === "active").length
      const completedBookings = bookingsData.filter((booking: any) => booking.status === "completed").length
      const upcomingBookings = bookingsData.filter((booking: any) => booking.status === "confirmed").length
      const totalSpent = bookingsData
        .filter((booking: any) => booking.paymentStatus === "paid")
        .reduce((sum: number, booking: any) => sum + booking.totalAmount, 0)

      setStats({
        activeBookings,
        completedBookings,
        totalSpent,
        upcomingBookings,
      })
    } catch (error) {
      console.error("Failed to fetch user data:", error)
    }
  }

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <UserLayout>
      <div className="space-y-6 bg-blue-800">
        {/* Welcome Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-amber-50">Welcome back, {user.fullName || user.username}!</h1>
            <p className="text-amber-50">Manage your car rentals and explore our fleet</p>
          </div>
          <Button>
            <Car className="h-4 w-4 mr-2" />
            Browse Cars
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Rentals</CardTitle>
              <Car className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{stats.activeBookings}</div>
              <p className="text-xs text-muted-foreground">Currently renting</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Bookings</CardTitle>
              <Calendar className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-secondary">{stats.upcomingBookings}</div>
              <p className="text-xs text-muted-foreground">Confirmed reservations</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed Trips</CardTitle>
              <Clock className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.completedBookings}</div>
              <p className="text-xs text-muted-foreground">Total rentals</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <CreditCard className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">${stats.totalSpent.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="browse" className="space-y-4">
          <TabsList>
            <TabsTrigger value="browse">Browse Cars</TabsTrigger>
            <TabsTrigger value="bookings">My Bookings</TabsTrigger>
            <TabsTrigger value="payments">Payment History</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-amber-50">Available Cars</h2>
              <div className="flex gap-2">
                <Button variant="outline">
                  <MapPin className="h-4 w-4 mr-2" />
                  Filter by Location
                </Button>
              </div>
            </div>
            <CarBrowser onBookingRequest={() => fetchUserData(user.id || 1)} />
          </TabsContent>

          <TabsContent value="bookings" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">My Bookings</h2>
              <Button variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                View Calendar
              </Button>
            </div>
            <BookingHistory bookings={bookings} onUpdate={() => fetchUserData(user.id || 1)} />
          </TabsContent>

          <TabsContent value="payments" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Payment History</h2>
              <Button variant="outline">
                <CreditCard className="h-4 w-4 mr-2" />
                Add Payment Method
              </Button>
            </div>
            <PaymentHistory />
          </TabsContent>

          <TabsContent value="profile" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Profile Settings</h2>
            </div>
            <ProfileSettings user={user} onUpdate={setUser} />
          </TabsContent>
        </Tabs>
      </div>
    </UserLayout>
  )
}
