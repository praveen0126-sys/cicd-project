"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Edit, Trash2, BookOpen, Search } from "lucide-react"

interface Book {
  id: string
  title: string
  author: string
  isbn: string
  genre: string
  publishedYear: number
  totalCopies: number
  availableCopies: number
  description: string
}

const mockBooks: Book[] = [
  {
    id: "1",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    isbn: "978-0-7432-7356-5",
    genre: "Classic Literature",
    publishedYear: 1925,
    totalCopies: 5,
    availableCopies: 3,
    description: "A classic American novel set in the Jazz Age",
  },
  {
    id: "2",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    isbn: "978-0-06-112008-4",
    genre: "Fiction",
    publishedYear: 1960,
    totalCopies: 4,
    availableCopies: 2,
    description: "A gripping tale of racial injustice and childhood innocence",
  },
  {
    id: "3",
    title: "1984",
    author: "George Orwell",
    isbn: "978-0-452-28423-4",
    genre: "Dystopian Fiction",
    publishedYear: 1949,
    totalCopies: 6,
    availableCopies: 0,
    description: "A dystopian social science fiction novel",
  },
]

export function BookManagement() {
  const [books, setBooks] = useState<Book[]>(mockBooks)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingBook, setEditingBook] = useState<Book | null>(null)

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.isbn.includes(searchTerm),
  )

  const handleAddBook = (bookData: Omit<Book, "id">) => {
    const newBook: Book = {
      ...bookData,
      id: Date.now().toString(),
    }
    setBooks([...books, newBook])
    setIsAddDialogOpen(false)
  }

  const handleEditBook = (bookData: Omit<Book, "id">) => {
    if (editingBook) {
      setBooks(books.map((book) => (book.id === editingBook.id ? { ...bookData, id: editingBook.id } : book)))
      setEditingBook(null)
    }
  }

  const handleDeleteBook = (bookId: string) => {
    if (confirm("Are you sure you want to delete this book?")) {
      setBooks(books.filter((book) => book.id !== bookId))
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search books..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add New Book
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Book</DialogTitle>
              <DialogDescription>
                Enter the details for the new book to add to the library collection.
              </DialogDescription>
            </DialogHeader>
            <BookForm onSubmit={handleAddBook} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {filteredBooks.map((book) => (
          <Card key={book.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{book.title}</CardTitle>
                  <CardDescription>by {book.author}</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Dialog open={editingBook?.id === book.id} onOpenChange={(open) => !open && setEditingBook(null)}>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline" onClick={() => setEditingBook(book)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Edit Book</DialogTitle>
                        <DialogDescription>Update the book details below.</DialogDescription>
                      </DialogHeader>
                      <BookForm initialData={book} onSubmit={handleEditBook} />
                    </DialogContent>
                  </Dialog>

                  <Button size="sm" variant="outline" onClick={() => handleDeleteBook(book.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="font-medium">ISBN:</span>
                  <p className="text-muted-foreground">{book.isbn}</p>
                </div>
                <div>
                  <span className="font-medium">Genre:</span>
                  <Badge variant="secondary" className="mt-1">
                    {book.genre}
                  </Badge>
                </div>
                <div>
                  <span className="font-medium">Published:</span>
                  <p className="text-muted-foreground">{book.publishedYear}</p>
                </div>
                <div>
                  <span className="font-medium">Copies:</span>
                  <p className="text-muted-foreground">
                    {book.availableCopies}/{book.totalCopies} available
                  </p>
                </div>
              </div>
              {book.description && (
                <div className="mt-4">
                  <span className="font-medium">Description:</span>
                  <p className="text-muted-foreground text-sm mt-1 text-pretty">{book.description}</p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No books found</h3>
          <p className="text-muted-foreground">Try adjusting your search or add a new book</p>
        </div>
      )}
    </div>
  )
}

function BookForm({
  initialData,
  onSubmit,
}: {
  initialData?: Book
  onSubmit: (data: Omit<Book, "id">) => void
}) {
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    author: initialData?.author || "",
    isbn: initialData?.isbn || "",
    genre: initialData?.genre || "",
    publishedYear: initialData?.publishedYear || new Date().getFullYear(),
    totalCopies: initialData?.totalCopies || 1,
    availableCopies: initialData?.availableCopies || 1,
    description: initialData?.description || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="title">Title *</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="author">Author *</Label>
          <Input
            id="author"
            value={formData.author}
            onChange={(e) => setFormData({ ...formData, author: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="isbn">ISBN</Label>
          <Input id="isbn" value={formData.isbn} onChange={(e) => setFormData({ ...formData, isbn: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="genre">Genre</Label>
          <Input
            id="genre"
            value={formData.genre}
            onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="publishedYear">Published Year</Label>
          <Input
            id="publishedYear"
            type="number"
            value={formData.publishedYear}
            onChange={(e) => setFormData({ ...formData, publishedYear: Number.parseInt(e.target.value) })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="totalCopies">Total Copies</Label>
          <Input
            id="totalCopies"
            type="number"
            min="1"
            value={formData.totalCopies}
            onChange={(e) => setFormData({ ...formData, totalCopies: Number.parseInt(e.target.value) })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="availableCopies">Available Copies</Label>
          <Input
            id="availableCopies"
            type="number"
            min="0"
            max={formData.totalCopies}
            value={formData.availableCopies}
            onChange={(e) => setFormData({ ...formData, availableCopies: Number.parseInt(e.target.value) })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={3}
        />
      </div>

      <Button type="submit" className="w-full">
        {initialData ? "Update Book" : "Add Book"}
      </Button>
    </form>
  )
}
