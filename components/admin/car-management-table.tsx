"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Edit, MoreHorizontal, Trash2, Eye, Wrench } from "lucide-react"

interface Car {
  id: number
  make: string
  model: string
  year: number
  category: string
  licensePlate: string
  color: string
  dailyRate: number
  status: string
  imageUrl: string
}

interface CarManagementTableProps {
  cars: Car[]
  onUpdate: () => void
}

export function CarManagementTable({ cars, onUpdate }: CarManagementTableProps) {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null)

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      available: { variant: "default" as const, label: "Available" },
      rented: { variant: "secondary" as const, label: "Rented" },
      maintenance: { variant: "destructive" as const, label: "Maintenance" },
      retired: { variant: "outline" as const, label: "Retired" },
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.available
    return (
      <Badge variant={config.variant} className="capitalize">
        {config.label}
      </Badge>
    )
  }

  const handleStatusChange = async (carId: number, newStatus: string) => {
    try {
      await fetch(`/api/cars/${carId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })
      onUpdate()
    } catch (error) {
      console.error("Failed to update car status:", error)
    }
  }

  const handleDeleteCar = async (carId: number) => {
    if (confirm("Are you sure you want to delete this car?")) {
      try {
        await fetch(`/api/cars/${carId}`, { method: "DELETE" })
        onUpdate()
      } catch (error) {
        console.error("Failed to delete car:", error)
      }
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Fleet Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vehicle</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>License Plate</TableHead>
                <TableHead>Daily Rate</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cars.map((car) => (
                <TableRow key={car.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={car.imageUrl || "/placeholder.svg"}
                        alt={`${car.make} ${car.model}`}
                        className="h-12 w-16 rounded object-cover"
                      />
                      <div>
                        <div className="font-medium">
                          {car.make} {car.model}
                        </div>
                        <div className="text-sm text-muted-foreground">{car.year}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{car.category}</Badge>
                  </TableCell>
                  <TableCell className="font-mono">{car.licensePlate}</TableCell>
                  <TableCell>${car.dailyRate}/day</TableCell>
                  <TableCell>{getStatusBadge(car.status)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit Car
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange(car.id, "maintenance")}>
                          <Wrench className="mr-2 h-4 w-4" />
                          Mark for Maintenance
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteCar(car.id)}>
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete Car
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
