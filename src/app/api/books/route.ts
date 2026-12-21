import { NextResponse } from 'next/server';

// Sample book data (in a real app, use a database)
const books = [
  { id: 1, title: "1984", author: "George Orwell", year: 1949, description: "Dystopian novel" },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960, description: "Novel about justice" },
];

// Helper function to find book index
const findBookIndex = (id: number) => books.findIndex(book => book.id === id);

export async function GET() {
  // Fetch all books
  return NextResponse.json(books);
}

export async function POST(req: Request) {
  const newBook = await req.json();
  newBook.id = books.length + 1; // Simple id assignment; better to use UUIDs
  books.push(newBook);

  return NextResponse.json(newBook, { status: 201 });
}

export async function PUT(req: Request) {
  const updatedBook = await req.json();
  const index = findBookIndex(updatedBook.id);

  if (index === -1) {
    return NextResponse.json({ error: "Book not found" }, { status: 404 });
  }

  books[index] = { ...books[index], ...updatedBook };
  return NextResponse.json(books[index]);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  const index = findBookIndex(id);

  if (index === -1) {
    return NextResponse.json({ error: "Book not found" }, { status: 404 });
  }

  const deletedBook = books.splice(index, 1);
  return NextResponse.json(deletedBook[0]);
}
