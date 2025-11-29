import React from "react";
import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition cursor-pointer">
      <h2 className="text-xl font-semibold">{book.title}</h2>
      <p className="text-gray-700">Author: {book.author}</p>
      <p className="text-gray-500 text-sm">Category: {book.category}</p>
      <p className={`mt-2 font-medium ${book.available ? "text-green-600" : "text-red-600"}`}>
        {book.available ? "Available" : "Not Available"}
      </p>
      <Link to={`/book/${book.id}`} className="text-blue-600 hover:underline mt-2 block">
        View Details
      </Link>
    </div>
  );
}

export default BookCard;
