"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Calendar, Clock, AlertTriangle, CheckCircle, Search, User, Mail } from "lucide-react"

interface BorrowingTransaction {
  id: string
  userId: string
  userName: string
  userEmail: string
  bookId: string
  bookTitle: string
  bookAuthor: string
  borrowDate: string
  dueDate: string
  returnDate?: string
  status: "active" | "overdue" | "returned"
  renewalCount: number
  maxRenewals: number
  fineAmount: number
}

interface ReservationRequest {
  id: string
  userId: string
  userName: string
  userEmail: string
  bookId: string
  bookTitle: string
  bookAuthor: string
  reservationDate: string
  position: number
  estimatedAvailableDate: string
  status: "waiting" | "ready" | "expired" | "fulfilled"
  notificationSent: boolean
}

const mockBorrowings: BorrowingTransaction[] = [
  {
    id: "1",
    userId: "user1",
    userName: "John Doe",
    userEmail: "john.doe@email.com",
    bookId: "book1",
    bookTitle: "The Great Gatsby",
    bookAuthor: "F. Scott Fitzgerald",
    borrowDate: "2024-01-15",
    dueDate: "2024-02-15",
    status: "active",
    renewalCount: 0,
    maxRenewals: 2,
    fineAmount: 0,
  },
  {
    id: "2",
    userId: "user1",
    userName: "John Doe",
    userEmail: "john.doe@email.com",
    bookId: "book2",
    bookTitle: "To Kill a Mockingbird",
    bookAuthor: "Harper Lee",
    borrowDate: "2024-01-10",
    dueDate: "2024-01-25",
    status: "overdue",
    renewalCount: 1,
    maxRenewals: 2,
    fineAmount: 5.5,
  },
  {
    id: "3",
    userId: "user2",
    userName: "Jane Smith",
    userEmail: "jane.smith@email.com",
    bookId: "book3",
    bookTitle: "1984",
    bookAuthor: "George Orwell",
    borrowDate: "2023-12-01",
    dueDate: "2024-01-01",
    returnDate: "2023-12-28",
    status: "returned",
    renewalCount: 0,
    maxRenewals: 2,
    fineAmount: 0,
  },
]

const mockReservations: ReservationRequest[] = [
  {
    id: "1",
    userId: "user1",
    userName: "John Doe",
    userEmail: "john.doe@email.com",
    bookId: "book3",
    bookTitle: "1984",
    bookAuthor: "George Orwell",
    reservationDate: "2024-01-20",
    position: 2,
    estimatedAvailableDate: "2024-02-05",
    status: "waiting",
    notificationSent: false,
  },
  {
    id: "2",
    userId: "user2",
    userName: "Jane Smith",
    userEmail: "jane.smith@email.com",
    bookId: "book4",
    bookTitle: "The Catcher in the Rye",
    bookAuthor: "J.D. Salinger",
    reservationDate: "2024-01-18",
    position: 1,
    estimatedAvailableDate: "2024-01-30",
    status: "ready",
    notificationSent: true,
  },
]

export function BorrowingSystem() {
  const [borrowings, setBorrowings] = useState<BorrowingTransaction[]>(mockBorrowings)
  const [reservations, setReservations] = useState<ReservationRequest[]>(mockReservations)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [isNewBorrowingOpen, setIsNewBorrowingOpen] = useState(false)

  const filteredBorrowings = borrowings.filter((borrowing) => {
    const matchesSearch =
      borrowing.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      borrowing.bookTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      borrowing.userEmail.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || borrowing.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const activeBorrowings = borrowings.filter((b) => b.status === "active").length
  const overdueBorrowings = borrowings.filter((b) => b.status === "overdue").length
  const totalFines = borrowings.reduce((sum, b) => sum + b.fineAmount, 0)
  const pendingReservations = reservations.filter((r) => r.status === "waiting").length

  const handleRenewBook = (borrowingId: string) => {
    setBorrowings(
      borrowings.map((b) => {
        if (b.id === borrowingId && b.renewalCount < b.maxRenewals) {
          const newDueDate = new Date(b.dueDate)
          newDueDate.setDate(newDueDate.getDate() + 30)
          return {
            ...b,
            renewalCount: b.renewalCount + 1,
            dueDate: newDueDate.toISOString().split("T")[0],
            status: "active" as const,
          }
        }
        return b
      }),
    )
  }

  const handleReturnBook = (borrowingId: string) => {
    setBorrowings(
      borrowings.map((b) => {
        if (b.id === borrowingId) {
          return {
            ...b,
            returnDate: new Date().toISOString().split("T")[0],
            status: "returned" as const,
          }
        }
        return b
      }),
    )
  }

  const handleFulfillReservation = (reservationId: string) => {
    setReservations(
      reservations.map((r) => {
        if (r.id === reservationId) {
          return { ...r, status: "fulfilled" as const }
        }
        return r
      }),
    )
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
      case "fulfilled":
        return <Badge className="bg-blue-600">Fulfilled</Badge>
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
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <BookOpen className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{activeBorrowings}</p>
                <p className="text-sm text-muted-foreground">Active Borrowings</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-8 w-8 text-red-500" />
              <div>
                <p className="text-2xl font-bold">{overdueBorrowings}</p>
                <p className="text-sm text-muted-foreground">Overdue Books</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-yellow-500" />
              <div>
                <p className="text-2xl font-bold">{pendingReservations}</p>
                <p className="text-sm text-muted-foreground">Pending Reservations</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-2xl font-bold">${totalFines.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Total Fines</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="borrowings" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="borrowings">Active Borrowings</TabsTrigger>
          <TabsTrigger value="reservations">Reservations</TabsTrigger>
        </TabsList>

        <TabsContent value="borrowings" className="space-y-4">
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search borrowings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex gap-2">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 bg-input border border-border rounded-md text-foreground"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="overdue">Overdue</option>
                <option value="returned">Returned</option>
              </select>

              <Dialog open={isNewBorrowingOpen} onOpenChange={setIsNewBorrowingOpen}>
                <DialogTrigger asChild>
                  <Button>New Borrowing</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Borrowing</DialogTitle>
                    <DialogDescription>Process a new book borrowing transaction.</DialogDescription>
                  </DialogHeader>
                  <NewBorrowingForm onClose={() => setIsNewBorrowingOpen(false)} />
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Borrowings List */}
          <div className="grid gap-4">
            {filteredBorrowings.map((borrowing) => {
              const daysUntilDue = getDaysUntilDue(borrowing.dueDate)
              return (
                <Card key={borrowing.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{borrowing.bookTitle}</CardTitle>
                        <CardDescription>
                          by {borrowing.bookAuthor} • Borrowed by {borrowing.userName}
                        </CardDescription>
                      </div>
                      {getStatusBadge(borrowing.status)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm mb-4">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Borrower</p>
                          <p className="text-muted-foreground">{borrowing.userEmail}</p>
                        </div>
                      </div>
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
                        <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Renewals</p>
                          <p className="text-muted-foreground">
                            {borrowing.renewalCount}/{borrowing.maxRenewals} used
                          </p>
                        </div>
                      </div>
                    </div>

                    {borrowing.fineAmount > 0 && (
                      <div className="flex items-center gap-2 text-red-400 text-sm mb-4">
                        <AlertTriangle className="h-4 w-4" />
                        <span>Outstanding fine: ${borrowing.fineAmount.toFixed(2)}</span>
                      </div>
                    )}

                    {borrowing.status !== "returned" && (
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => handleReturnBook(borrowing.id)}>
                          Mark as Returned
                        </Button>
                        {borrowing.renewalCount < borrowing.maxRenewals && borrowing.status === "active" && (
                          <Button size="sm" onClick={() => handleRenewBook(borrowing.id)}>
                            Renew Book
                          </Button>
                        )}
                        <Button size="sm" variant="outline">
                          <Mail className="h-4 w-4 mr-2" />
                          Send Reminder
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {filteredBorrowings.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No borrowings found</h3>
              <p className="text-muted-foreground">Try adjusting your search criteria</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="reservations" className="space-y-4">
          <div className="grid gap-4">
            {reservations.map((reservation) => (
              <Card key={reservation.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{reservation.bookTitle}</CardTitle>
                      <CardDescription>
                        by {reservation.bookAuthor} • Reserved by {reservation.userName}
                      </CardDescription>
                    </div>
                    {getStatusBadge(reservation.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm mb-4">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium">Reserved by</p>
                        <p className="text-muted-foreground">{reservation.userEmail}</p>
                      </div>
                    </div>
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

                  <div className="flex gap-2">
                    {reservation.status === "ready" && (
                      <Button size="sm" onClick={() => handleFulfillReservation(reservation.id)}>
                        Process Borrowing
                      </Button>
                    )}
                    <Button size="sm" variant="outline">
                      <Mail className="h-4 w-4 mr-2" />
                      Notify User
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {reservations.length === 0 && (
            <div className="text-center py-12">
              <Clock className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No reservations found</h3>
              <p className="text-muted-foreground">All reservations have been processed</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

function NewBorrowingForm({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({
    userId: "",
    bookId: "",
    dueDate: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Process new borrowing
    alert("New borrowing created successfully!")
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="userId">User ID or Email</Label>
        <Input
          id="userId"
          placeholder="Enter user ID or email"
          value={formData.userId}
          onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="bookId">Book ID or ISBN</Label>
        <Input
          id="bookId"
          placeholder="Enter book ID or ISBN"
          value={formData.bookId}
          onChange={(e) => setFormData({ ...formData, bookId: e.target.value })}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="dueDate">Due Date</Label>
        <Input
          id="dueDate"
          type="date"
          value={formData.dueDate}
          onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
          required
        />
      </div>
      <div className="flex gap-2">
        <Button type="submit" className="flex-1">
          Create Borrowing
        </Button>
        <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
          Cancel
        </Button>
      </div>
    </form>
  )
}
