"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Users, BarChart3, Shield, Clock, UserPlus } from "lucide-react"
import { BookCatalog } from "@/components/book-catalog"
import { BookManagement } from "@/components/book-management"
import { UserBorrowings } from "@/components/user-borrowings"
import { UserProfile } from "@/components/user-profile"
import { AdminUserManagement } from "@/components/admin-user-management"
import { AdminReports } from "@/components/admin-reports"
import { BorrowingSystem } from "@/components/borrowing-system"

interface UserData {
  id: string
  email: string
  name: string
  phone: string
  address: string
  membershipDate: string
  role: "user" | "admin"
}

export default function HomePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState<"user" | "admin">("user")
  const [currentUser, setCurrentUser] = useState<UserData | null>(null)
  const [activeView, setActiveView] = useState<string>("dashboard")
  const [authMode, setAuthMode] = useState<"login" | "signup">("login")

  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser")
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      setCurrentUser(userData)
      setIsLoggedIn(true)
      setUserRole(userData.role)
    }
  }, [])

  const handleLogin = (email: string, password: string, role: "user" | "admin") => {
    const users = JSON.parse(localStorage.getItem("libraryUsers") || "[]")
    const user = users.find((u: UserData) => u.email === email && u.role === role)

    if (user) {
      setIsLoggedIn(true)
      setUserRole(role)
      setCurrentUser(user)
      setActiveView("dashboard")
      localStorage.setItem("currentUser", JSON.stringify(user))
    } else {
      alert("Invalid credentials or user not found")
    }
  }

  const handleSignup = (userData: Omit<UserData, "id" | "membershipDate">) => {
    const users = JSON.parse(localStorage.getItem("libraryUsers") || "[]")

    // Check if user already exists
    const existingUser = users.find((u: UserData) => u.email === userData.email)
    if (existingUser) {
      alert("User with this email already exists")
      return
    }

    // Create new user
    const newUser: UserData = {
      ...userData,
      id: Date.now().toString(),
      membershipDate: new Date().toISOString().split("T")[0],
    }

    users.push(newUser)
    localStorage.setItem("libraryUsers", JSON.stringify(users))

    // Auto login after signup
    setIsLoggedIn(true)
    setUserRole(userData.role)
    setCurrentUser(newUser)
    setActiveView("dashboard")
    localStorage.setItem("currentUser", JSON.stringify(newUser))
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentUser(null)
    setActiveView("dashboard")
    localStorage.removeItem("currentUser")
  }

  if (isLoggedIn) {
    return userRole === "admin" ? (
      <AdminDashboard
        activeView={activeView}
        setActiveView={setActiveView}
        onLogout={handleLogout}
        currentUser={currentUser}
      />
    ) : (
      <UserDashboard
        activeView={activeView}
        setActiveView={setActiveView}
        onLogout={handleLogout}
        currentUser={currentUser}
      />
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center min-h-screen">
          <div className="w-full max-w-md space-y-8">
            <div className="text-center">
              <BookOpen className="mx-auto h-12 w-12 text-primary" />
              <h1 className="mt-6 text-3xl font-bold text-balance">LibraryHub</h1>
              <p className="mt-2 text-muted-foreground text-pretty">
                Modern library management system for seamless book lending and inventory management
              </p>
            </div>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{authMode === "login" ? "Welcome Back" : "Join LibraryHub"}</CardTitle>
                    <CardDescription>
                      {authMode === "login"
                        ? "Sign in to your account to continue"
                        : "Create your account to get started"}
                    </CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setAuthMode(authMode === "login" ? "signup" : "login")}
                    className="flex items-center gap-2"
                  >
                    <UserPlus className="h-4 w-4" />
                    {authMode === "login" ? "Sign Up" : "Sign In"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="user" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="user">User {authMode === "login" ? "Login" : "Signup"}</TabsTrigger>
                    <TabsTrigger value="admin">Admin {authMode === "login" ? "Login" : "Signup"}</TabsTrigger>
                  </TabsList>

                  <TabsContent value="user" className="space-y-4">
                    {authMode === "login" ? (
                      <LoginForm onLogin={(email, password) => handleLogin(email, password, "user")} />
                    ) : (
                      <SignupForm onSignup={(userData) => handleSignup({ ...userData, role: "user" })} />
                    )}
                  </TabsContent>

                  <TabsContent value="admin" className="space-y-4">
                    {authMode === "login" ? (
                      <LoginForm onLogin={(email, password) => handleLogin(email, password, "admin")} />
                    ) : (
                      <SignupForm onSignup={(userData) => handleSignup({ ...userData, role: "admin" })} />
                    )}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4 text-center">
              <Card className="p-4">
                <Users className="mx-auto h-8 w-8 text-primary mb-2" />
                <h3 className="font-semibold">For Users</h3>
                <p className="text-sm text-muted-foreground">Browse, reserve, and borrow books</p>
              </Card>
              <Card className="p-4">
                <Shield className="mx-auto h-8 w-8 text-primary mb-2" />
                <h3 className="font-semibold">For Admins</h3>
                <p className="text-sm text-muted-foreground">Manage inventory and users</p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function LoginForm({ onLogin }: { onLogin: (email: string, password: string) => void }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onLogin(email, password)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>
      <Button type="submit" className="w-full">
        Sign In
      </Button>
    </form>
  )
}

function SignupForm({ onSignup }: { onSignup: (userData: Omit<UserData, "id" | "membershipDate" | "role">) => void }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match")
      return
    }

    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters long")
      return
    }

    onSignup({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
    })
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <Input
          id="name"
          type="text"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={(e) => handleChange("name", e.target.value)}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="signup-email">Email</Label>
        <Input
          id="signup-email"
          type="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number</Label>
        <Input
          id="phone"
          type="tel"
          placeholder="Enter your phone number"
          value={formData.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="address">Address</Label>
        <Input
          id="address"
          type="text"
          placeholder="Enter your address"
          value={formData.address}
          onChange={(e) => handleChange("address", e.target.value)}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="signup-password">Password</Label>
        <Input
          id="signup-password"
          type="password"
          placeholder="Create a password (min 6 characters)"
          value={formData.password}
          onChange={(e) => handleChange("password", e.target.value)}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="confirm-password">Confirm Password</Label>
        <Input
          id="confirm-password"
          type="password"
          placeholder="Confirm your password"
          value={formData.confirmPassword}
          onChange={(e) => handleChange("confirmPassword", e.target.value)}
          required
        />
      </div>
      <Button type="submit" className="w-full">
        Create Account
      </Button>
    </form>
  )
}

function UserDashboard({
  activeView,
  setActiveView,
  onLogout,
  currentUser,
}: {
  activeView: string
  setActiveView: (view: string) => void
  onLogout: () => void
  currentUser: UserData | null
}) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-semibold">LibraryHub</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden md:block">
              Welcome, {currentUser?.name || "User"}
            </span>
            <nav className="hidden md:flex items-center gap-4">
              <Button
                variant={activeView === "dashboard" ? "default" : "ghost"}
                onClick={() => setActiveView("dashboard")}
              >
                Dashboard
              </Button>
              <Button variant={activeView === "catalog" ? "default" : "ghost"} onClick={() => setActiveView("catalog")}>
                Browse Books
              </Button>
              <Button
                variant={activeView === "borrowings" ? "default" : "ghost"}
                onClick={() => setActiveView("borrowings")}
              >
                My Books
              </Button>
              <Button variant={activeView === "profile" ? "default" : "ghost"} onClick={() => setActiveView("profile")}>
                Profile
              </Button>
            </nav>
            <Button variant="outline" onClick={onLogout}>
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {activeView === "dashboard" && (
          <div className="grid gap-6">
            <div>
              <h2 className="text-2xl font-bold mb-4">Welcome to Your Library</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5" />
                      Browse Books
                    </CardTitle>
                    <CardDescription>Search and discover books in our collection</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full" onClick={() => setActiveView("catalog")}>
                      Explore Catalog
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      My Borrowings
                    </CardTitle>
                    <CardDescription>View your current and past borrowings</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant="outline"
                      className="w-full bg-transparent"
                      onClick={() => setActiveView("borrowings")}
                    >
                      View History
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      My Profile
                    </CardTitle>
                    <CardDescription>Manage your account and preferences</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant="outline"
                      className="w-full bg-transparent"
                      onClick={() => setActiveView("profile")}
                    >
                      View Profile
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Overview</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">2</div>
                    <div className="text-sm text-muted-foreground">Current Books</div>
                  </div>
                </Card>
                <Card className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-500">1</div>
                    <div className="text-sm text-muted-foreground">Overdue</div>
                  </div>
                </Card>
                <Card className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-500">2</div>
                    <div className="text-sm text-muted-foreground">Reservations</div>
                  </div>
                </Card>
                <Card className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">47</div>
                    <div className="text-sm text-muted-foreground">Total Borrowed</div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        )}

        {activeView === "catalog" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Book Catalog</h2>
            <BookCatalog />
          </div>
        )}

        {activeView === "borrowings" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">My Books</h2>
            <UserBorrowings />
          </div>
        )}

        {activeView === "profile" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">My Profile</h2>
            <UserProfile currentUser={currentUser} />
          </div>
        )}
      </main>
    </div>
  )
}

function AdminDashboard({
  activeView,
  setActiveView,
  onLogout,
  currentUser,
}: {
  activeView: string
  setActiveView: (view: string) => void
  onLogout: () => void
  currentUser: UserData | null
}) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-semibold">LibraryHub Admin</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden md:block">
              Welcome, Admin {currentUser?.name || "User"}
            </span>
            <nav className="hidden md:flex items-center gap-4">
              <Button
                variant={activeView === "dashboard" ? "default" : "ghost"}
                onClick={() => setActiveView("dashboard")}
              >
                Dashboard
              </Button>
              <Button variant={activeView === "books" ? "default" : "ghost"} onClick={() => setActiveView("books")}>
                Manage Books
              </Button>
              <Button variant={activeView === "users" ? "default" : "ghost"} onClick={() => setActiveView("users")}>
                Users
              </Button>
              <Button
                variant={activeView === "borrowings" ? "default" : "ghost"}
                onClick={() => setActiveView("borrowings")}
              >
                Borrowings
              </Button>
              <Button variant={activeView === "reports" ? "default" : "ghost"} onClick={() => setActiveView("reports")}>
                Reports
              </Button>
            </nav>
            <Button variant="outline" onClick={onLogout}>
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {activeView === "dashboard" && (
          <div className="grid gap-6">
            <div>
              <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5" />
                      Book Management
                    </CardTitle>
                    <CardDescription>Add, edit, and manage books</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full" onClick={() => setActiveView("books")}>
                      Manage Books
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      User Management
                    </CardTitle>
                    <CardDescription>Manage library members</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="w-full bg-transparent" onClick={() => setActiveView("users")}>
                      Manage Users
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Borrowing System
                    </CardTitle>
                    <CardDescription>Manage borrowings and reservations</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant="outline"
                      className="w-full bg-transparent"
                      onClick={() => setActiveView("borrowings")}
                    >
                      View Borrowings
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Reports
                    </CardTitle>
                    <CardDescription>View library statistics</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant="outline"
                      className="w-full bg-transparent"
                      onClick={() => setActiveView("reports")}
                    >
                      View Reports
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      System Settings
                    </CardTitle>
                    <CardDescription>Configure system settings</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="w-full bg-transparent">
                      Settings
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">System Overview</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">1,247</div>
                    <div className="text-sm text-muted-foreground">Total Books</div>
                  </div>
                </Card>
                <Card className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-500">342</div>
                    <div className="text-sm text-muted-foreground">Active Users</div>
                  </div>
                </Card>
                <Card className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-500">89</div>
                    <div className="text-sm text-muted-foreground">Books Borrowed Today</div>
                  </div>
                </Card>
                <Card className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-500">23</div>
                    <div className="text-sm text-muted-foreground">Overdue Books</div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        )}

        {activeView === "books" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Book Management</h2>
            <BookManagement />
          </div>
        )}

        {activeView === "users" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">User Management</h2>
            <AdminUserManagement />
          </div>
        )}

        {activeView === "borrowings" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Borrowing System</h2>
            <BorrowingSystem />
          </div>
        )}

        {activeView === "reports" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Library Reports</h2>
            <AdminReports />
          </div>
        )}
      </main>
    </div>
  )
}
