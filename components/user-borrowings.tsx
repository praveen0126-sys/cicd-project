"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Calendar, Clock, CheckCircle, AlertCircle } from "lucide-react"

interface Borrowing {
  id: string
  bookTitle: string
  bookAuthor: string
  borrowDate: string
  dueDate: string
  returnDate?: string
  status: "active" | "overdue" | "returned"
  renewalCount: number
  maxRenewals: number
}

interface Reservation {
  id: string
  bookTitle: string
  bookAuthor: string
  reservationDate: string
  position: number
  estimatedAvailableDate: string
  status: "waiting" | "ready" | "expired"
}

const mockBorrowings: Borrowing[] = [
  {
    id: "1",
    bookTitle: "The Great Gatsby",
    bookAuthor: "F. Scott Fitzgerald",
    borrowDate: "2024-01-15",
    dueDate: "2024-02-15",
    status: "active",
    renewalCount: 0,
    maxRenewals: 2,
  },
  {
    id: "2",
    bookTitle: "To Kill a Mockingbird",
    bookAuthor: "Harper Lee",
    borrowDate: "2024-01-10",
    dueDate: "2024-01-25",
    status: "overdue",
    renewalCount: 1,
    maxRenewals: 2,
  },
  {
    id: "3",
    bookTitle: "Pride and Prejudice",
    bookAuthor: "Jane Austen",
    borrowDate: "2023-12-01",
    dueDate: "2024-01-01",
    returnDate: "2023-12-28",
    status: "returned",
    renewalCount: 0,
    maxRenewals: 2,
  },
]

const mockReservations: Reservation[] = [
  {
    id: "1",
    bookTitle: "1984",
    bookAuthor: "George Orwell",
    reservationDate: "2024-01-20",
    position: 2,
    estimatedAvailableDate: "2024-02-05",
    status: "waiting",
  },
  {
    id: "2",
    bookTitle: "The Catcher in the Rye",
    bookAuthor: "J.D. Salinger",
    reservationDate: "2024-01-18",
    position: 1,
    estimatedAvailableDate: "2024-01-30",
    status: "ready",
  },
]

export function UserBorrowings() {
  const [borrowings] = useState<Borrowing[]>(mockBorrowings)
  const [reservations] = useState<Reservation[]>(mockReservations)

  const activeBorrowings = borrowings.filter((b) => b.status === "active" || b.status === "overdue")
  const borrowingHistory = borrowings.filter((b) => b.status === "returned")

  const handleRenew = (borrowingId: string) => {
    alert(`Book ${borrowingId} renewed successfully!`)
  }

  const handleReturn = (borrowingId: string) => {
    alert(`Book ${borrowingId} returned successfully!`)
  }

  const handleCancelReservation = (reservationId: string) => {
    alert(`Reservation ${reservationId} cancelled successfully!`)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-600">Active</Badge>
      case "overdue":
        return <Badge variant="destructive">Overdue</Badge>
      case "returned":
        return <Badge variant="secondary">Returned</Badge>
      case "waiting":
        return <Badge variant="outline">Waiting</Badge>
      case "ready":
        return <Badge className="bg-green-600">Ready</Badge>
      case "expired":
        return <Badge variant="destructive">Expired</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date()
    const due = new Date(dueDate)
    const diffTime = due.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="current" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="current">Current Borrowings</TabsTrigger>
          <TabsTrigger value="reservations">Reservations</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="space-y-4">
          {activeBorrowings.length > 0 ? (
            <div className="grid gap-4">
              {activeBorrowings.map((borrowing) => {
                const daysUntilDue = getDaysUntilDue(borrowing.dueDate)
                return (
                  <Card key={borrowing.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{borrowing.bookTitle}</CardTitle>
                          <CardDescription>by {borrowing.bookAuthor}</CardDescription>
                        </div>
                        {getStatusBadge(borrowing.status)}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium">Borrowed</p>
                            <p className="text-muted-foreground">{formatDate(borrowing.borrowDate)}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium">Due Date</p>
                            <p
                              className={
                                borrowing.status === "overdue"
                                  ? "text-red-400"
                                  : daysUntilDue <= 3
                                    ? "text-yellow-400"
                                    : "text-muted-foreground"
                              }
                            >
                              {formatDate(borrowing.dueDate)}
                              {borrowing.status === "active" && (
                                <span className="ml-1">
                                  ({daysUntilDue > 0 ? `${daysUntilDue} days left` : "Due today"})
                                </span>
                              )}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <AlertCircle className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium">Renewals</p>
                            <p className="text-muted-foreground">
                              {borrowing.renewalCount}/{borrowing.maxRenewals} used
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button size="sm" variant="outline" onClick={() => handleReturn(borrowing.id)}>
                          Return Book
                        </Button>
                        {borrowing.renewalCount < borrowing.maxRenewals && (
                          <Button size="sm" onClick={() => handleRenew(borrowing.id)}>
                            Renew
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No current borrowings</h3>
                <p className="text-muted-foreground">Browse the catalog to borrow your first book!</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="reservations" className="space-y-4">
          {reservations.length > 0 ? (
            <div className="grid gap-4">
              {reservations.map((reservation) => (
                <Card key={reservation.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{reservation.bookTitle}</CardTitle>
                        <CardDescription>by {reservation.bookAuthor}</CardDescription>
                      </div>
                      {getStatusBadge(reservation.status)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Reserved</p>
                          <p className="text-muted-foreground">{formatDate(reservation.reservationDate)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Queue Position</p>
                          <p className="text-muted-foreground">#{reservation.position}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Estimated Available</p>
                          <p className="text-muted-foreground">{formatDate(reservation.estimatedAvailableDate)}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button size="sm" variant="outline" onClick={() => handleCancelReservation(reservation.id)}>
                        Cancel Reservation
                      </Button>
                      {reservation.status === "ready" && <Button size="sm">Borrow Now</Button>}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No active reservations</h3>
                <p className="text-muted-foreground">Reserve books from the catalog when they're unavailable!</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          {borrowingHistory.length > 0 ? (
            <div className="grid gap-4">
              {borrowingHistory.map((borrowing) => (
                <Card key={borrowing.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{borrowing.bookTitle}</CardTitle>
                        <CardDescription>by {borrowing.bookAuthor}</CardDescription>
                      </div>
                      {getStatusBadge(borrowing.status)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Borrowed</p>
                          <p className="text-muted-foreground">{formatDate(borrowing.borrowDate)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Returned</p>
                          <p className="text-muted-foreground">
                            {borrowing.returnDate ? formatDate(borrowing.returnDate) : "N/A"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Renewals Used</p>
                          <p className="text-muted-foreground">{borrowing.renewalCount}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No borrowing history</h3>
                <p className="text-muted-foreground">Your past borrowings will appear here!</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
