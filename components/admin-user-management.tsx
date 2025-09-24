"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Search, UserPlus, Edit, Ban, CheckCircle, AlertTriangle, Users } from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  phone: string
  membershipType: "basic" | "premium" | "student"
  memberSince: string
  status: "active" | "suspended" | "inactive"
  currentBorrowings: number
  totalBorrowings: number
  overdueBooks: number
  fineAmount: number
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "+1 (555) 123-4567",
    membershipType: "premium",
    memberSince: "2023-01-15",
    status: "active",
    currentBorrowings: 2,
    totalBorrowings: 47,
    overdueBooks: 1,
    fineAmount: 5.5,
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane.smith@email.com",
    phone: "+1 (555) 234-5678",
    membershipType: "student",
    memberSince: "2023-03-20",
    status: "active",
    currentBorrowings: 1,
    totalBorrowings: 23,
    overdueBooks: 0,
    fineAmount: 0,
  },
  {
    id: "3",
    name: "Bob Johnson",
    email: "bob.johnson@email.com",
    phone: "+1 (555) 345-6789",
    membershipType: "basic",
    memberSince: "2022-11-10",
    status: "suspended",
    currentBorrowings: 0,
    totalBorrowings: 15,
    overdueBooks: 3,
    fineAmount: 25.0,
  },
]

export function AdminUserManagement() {
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || user.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const activeUsers = users.filter((u) => u.status === "active").length
  const suspendedUsers = users.filter((u) => u.status === "suspended").length
  const usersWithOverdue = users.filter((u) => u.overdueBooks > 0).length
  const totalFines = users.reduce((sum, u) => sum + u.fineAmount, 0)

  const handleSuspendUser = (userId: string) => {
    setUsers(users.map((user) => (user.id === userId ? { ...user, status: "suspended" as const } : user)))
  }

  const handleActivateUser = (userId: string) => {
    setUsers(users.map((user) => (user.id === userId ? { ...user, status: "active" as const } : user)))
  }

  const getMembershipBadge = (type: string) => {
    switch (type) {
      case "premium":
        return <Badge className="bg-yellow-600">Premium</Badge>
      case "student":
        return <Badge className="bg-blue-600">Student</Badge>
      default:
        return <Badge variant="secondary">Basic</Badge>
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-600">Active</Badge>
      case "suspended":
        return <Badge variant="destructive">Suspended</Badge>
      case "inactive":
        return <Badge variant="secondary">Inactive</Badge>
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

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{users.length}</p>
                <p className="text-sm text-muted-foreground">Total Users</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-2xl font-bold">{activeUsers}</p>
                <p className="text-sm text-muted-foreground">Active Users</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
              <div>
                <p className="text-2xl font-bold">{usersWithOverdue}</p>
                <p className="text-sm text-muted-foreground">Users with Overdue</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Ban className="h-8 w-8 text-red-500" />
              <div>
                <p className="text-2xl font-bold">${totalFines.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Total Fines</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search users..."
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
            <option value="suspended">Suspended</option>
            <option value="inactive">Inactive</option>
          </select>

          <Dialog>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2">
                <UserPlus className="h-4 w-4" />
                Add User
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New User</DialogTitle>
                <DialogDescription>Create a new library member account.</DialogDescription>
              </DialogHeader>
              <div className="text-center py-8">
                <p className="text-muted-foreground">User registration form would go here.</p>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Users List */}
      <div className="grid gap-4">
        {filteredUsers.map((user) => (
          <Card key={user.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{user.name}</CardTitle>
                  <CardDescription>{user.email}</CardDescription>
                </div>
                <div className="flex gap-2">
                  {getStatusBadge(user.status)}
                  {getMembershipBadge(user.membershipType)}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm mb-4">
                <div>
                  <span className="font-medium">Phone:</span>
                  <p className="text-muted-foreground">{user.phone}</p>
                </div>
                <div>
                  <span className="font-medium">Member Since:</span>
                  <p className="text-muted-foreground">{formatDate(user.memberSince)}</p>
                </div>
                <div>
                  <span className="font-medium">Current Books:</span>
                  <p className="text-muted-foreground">{user.currentBorrowings}</p>
                </div>
                <div>
                  <span className="font-medium">Total Borrowed:</span>
                  <p className="text-muted-foreground">{user.totalBorrowings}</p>
                </div>
              </div>

              {(user.overdueBooks > 0 || user.fineAmount > 0) && (
                <div className="flex gap-4 text-sm mb-4">
                  {user.overdueBooks > 0 && (
                    <div className="flex items-center gap-1 text-red-400">
                      <AlertTriangle className="h-4 w-4" />
                      <span>{user.overdueBooks} overdue books</span>
                    </div>
                  )}
                  {user.fineAmount > 0 && (
                    <div className="flex items-center gap-1 text-red-400">
                      <span>Outstanding fines: ${user.fineAmount.toFixed(2)}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
                {user.status === "active" ? (
                  <Button size="sm" variant="outline" onClick={() => handleSuspendUser(user.id)}>
                    <Ban className="h-4 w-4 mr-2" />
                    Suspend
                  </Button>
                ) : (
                  <Button size="sm" onClick={() => handleActivateUser(user.id)}>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Activate
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-12">
          <Users className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No users found</h3>
          <p className="text-muted-foreground">Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  )
}
