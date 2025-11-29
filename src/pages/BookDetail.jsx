import React from "react";
import { useParams, Link } from "react-router-dom";
import books from "../data/books";

function BookDetail() {
  const { id } = useParams();
  const book = books.find((b) => b.id === parseInt(id));

  if (!book) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <p className="text-red-600">Book not found</p>
        <Link to="/library" className="text-blue-600 hover:underline">
          Back to Library
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-3xl font-bold mb-4">{book.title}</h1>
      <p className="mb-2"><strong>Author:</strong> {book.author}</p>
      <p className="mb-2"><strong>Category:</strong> {book.category}</p>
      <p className={`mb-4 font-semibold ${book.available ? "text-green-600" : "text-red-600"}`}>
        {book.available ? "Available" : "Not Available"}
      </p>
      <Link to="/library" className="text-blue-600 hover:underline">
        Back to Library
      </Link>
    </div>
  );
}

export default BookDetail;
