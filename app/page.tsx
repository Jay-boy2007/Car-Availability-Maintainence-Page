import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Car, Shield, Clock, Users } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Car className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground font-sans">CarRental Pro</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-blue-700">
              <Link href="/" className="text-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/cars" className="text-foreground hover:text-primary transition-colors">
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
              <Link href="/auth/register">
                <Button>Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-50 h - h-screen bg-cover bg-center" style={{ backgroundImage: "url('/toyota-camry.jpg')"}}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-foreground mb-6 font-sans">Rent Your Perfect Car Today</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Choose from our premium fleet of vehicles. Professional service, competitive rates, and seamless booking
            experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/cars">
              <Button size="lg" className="text-lg px-8">
                Browse Cars
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12 font-sans">Why Choose CarRental Pro?</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="text-center">
                <Car className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Premium Fleet</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Wide selection of well-maintained vehicles from economy to luxury
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Fully Insured</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Comprehensive insurance coverage for your peace of mind
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>24/7 Support</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Round-the-clock customer support for any assistance you need
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Trusted Service</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Thousands of satisfied customers and excellent reviews
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Car className="h-6 w-6 text-primary" />
                <h4 className="text-lg font-semibold text-foreground">CarRental Pro</h4>
              </div>
              <p className="text-muted-foreground">
                Federal Polytechnic Ilaro, P.M.B 50 Oja-Odan road Ilaro. Ogun State.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Opening Hours</h4>
              <div className="space-y-2 text-muted-foreground">
                <p>Monday - Friday</p>
                <p>10:00 AM - 08:00 PM</p>
                <p>Tel: +234-902-124-2234</p>
                <p>Email: uniquenny@gmail.com</p>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <Button variant="outline" size="sm">
                  Facebook
                </Button>
                <Button variant="outline" size="sm">
                  Instagram
                </Button>
                <Button variant="outline" size="sm">
                  Twitter
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-4">Copyright © 2025 CarRental Pro Co., Ltd.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
