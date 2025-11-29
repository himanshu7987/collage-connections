import React, { useState } from "react";
import booksData from "../data/books";
import BookCard from "../components/BookCard";

function BookList() {
  const [search, setSearch] = useState("");

  const filteredBooks = booksData.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()) || book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Library Books</h1>

      <input
        type="text"
        placeholder="Search by title or author"
        className="w-full mb-6 px-4 py-2 border rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
        {filteredBooks.length === 0 && <p>No books found</p>}
      </div>
    </div>
  );
}

export default BookList;
