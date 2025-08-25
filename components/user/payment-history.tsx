"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CreditCard, Download, Eye, RefreshCw } from "lucide-react"

interface Payment {
  id: string
  transactionId: string
  bookingId: number
  amount: number
  currency: string
  status: string
  paymentMethod: string
  timestamp: string
  carDetails: string
}

export function PaymentHistory() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPaymentHistory()
  }, [])

  const fetchPaymentHistory = async () => {
    setLoading(true)
    try {
      // Mock payment history - in real app, this would fetch from API
      const mockPayments: Payment[] = [
        {
          id: "1",
          transactionId: "TXN_1704067200_abc123",
          bookingId: 1,
          amount: 175.0,
          currency: "USD",
          status: "completed",
          paymentMethod: "****1234",
          timestamp: "2024-01-01T10:00:00Z",
          carDetails: "Toyota Corolla - 5 days",
        },
        {
          id: "2",
          transactionId: "TXN_1704153600_def456",
          bookingId: 2,
          amount: 600.0,
          currency: "USD",
          status: "completed",
          paymentMethod: "****5678",
          timestamp: "2024-01-02T14:30:00Z",
          carDetails: "BMW 3 Series - 4 days",
        },
        {
          id: "3",
          transactionId: "TXN_1704240000_ghi789",
          bookingId: 3,
          amount: 95.0,
          currency: "USD",
          status: "refunded",
          paymentMethod: "****9012",
          timestamp: "2024-01-03T09:15:00Z",
          carDetails: "Honda Civic - 2 days (Cancelled)",
        },
      ]

      setPayments(mockPayments)
    } catch (error) {
      console.error("Failed to fetch payment history:", error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      completed: { variant: "default" as const, label: "Completed" },
      pending: { variant: "secondary" as const, label: "Pending" },
      failed: { variant: "destructive" as const, label: "Failed" },
      refunded: { variant: "outline" as const, label: "Refunded" },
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
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const downloadReceipt = (transactionId: string) => {
    // Mock receipt download - in real app, this would generate/download actual receipt
    alert(`Downloading receipt for transaction ${transactionId}`)
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <RefreshCw className="h-6 w-6 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Payment History
        </CardTitle>
        <CardDescription>View your payment transactions and download receipts</CardDescription>
      </CardHeader>
      <CardContent>
        {payments.length === 0 ? (
          <div className="text-center py-8">
            <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No payments yet</h3>
            <p className="text-muted-foreground">Your payment history will appear here after you make bookings.</p>
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transaction</TableHead>
                  <TableHead>Car & Duration</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium">{payment.transactionId}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div className="font-medium">{payment.carDetails}</div>
                        <div className="text-muted-foreground">Booking #{payment.bookingId}</div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">
                      ${payment.amount.toFixed(2)} {payment.currency}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4 text-muted-foreground" />
                        {payment.paymentMethod}
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(payment.status)}</TableCell>
                    <TableCell className="text-sm">{formatDate(payment.timestamp)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => downloadReceipt(payment.transactionId)}>
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
