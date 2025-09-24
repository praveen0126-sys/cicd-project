"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, BookOpen, Calendar, User, Star } from "lucide-react"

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
  rating: number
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
    rating: 4.2,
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
    rating: 4.5,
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
    rating: 4.4,
  },
  {
    id: "4",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    isbn: "978-0-14-143951-8",
    genre: "Romance",
    publishedYear: 1813,
    totalCopies: 3,
    availableCopies: 1,
    description: "A romantic novel of manners",
    rating: 4.3,
  },
]

export function BookCatalog() {
  const [books] = useState<Book[]>(mockBooks)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedGenre, setSelectedGenre] = useState<string>("all")

  const genres = ["all", ...Array.from(new Set(books.map((book) => book.genre)))]

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGenre = selectedGenre === "all" || book.genre === selectedGenre
    return matchesSearch && matchesGenre
  })

  const handleReserve = (bookId: string) => {
    alert(`Book ${bookId} reserved successfully!`)
  }

  const handleBorrow = (bookId: string) => {
    alert(`Book ${bookId} borrowed successfully!`)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search books by title or author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
          className="px-3 py-2 bg-input border border-border rounded-md text-foreground"
        >
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre === "all" ? "All Genres" : genre}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBooks.map((book) => (
          <Card key={book.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg text-balance">{book.title}</CardTitle>
                  <CardDescription className="flex items-center gap-1 mt-1">
                    <User className="h-3 w-3" />
                    {book.author}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Star className="h-3 w-3 fill-current text-yellow-500" />
                  {book.rating}
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="space-y-3 flex-1">
                <p className="text-sm text-muted-foreground text-pretty">{book.description}</p>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">{book.genre}</Badge>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {book.publishedYear}
                  </Badge>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Available:</span>
                  <span className={book.availableCopies > 0 ? "text-green-400" : "text-red-400"}>
                    {book.availableCopies}/{book.totalCopies} copies
                  </span>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                {book.availableCopies > 0 ? (
                  <>
                    <Button size="sm" className="flex-1" onClick={() => handleBorrow(book.id)}>
                      Borrow
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 bg-transparent"
                      onClick={() => handleReserve(book.id)}
                    >
                      Reserve
                    </Button>
                  </>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => handleReserve(book.id)}
                  >
                    Reserve (Waitlist)
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No books found</h3>
          <p className="text-muted-foreground">Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  )
}
