import React from "react";
import { Link } from "react-router-dom";

function ThreadCard({ thread }) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition cursor-pointer">
      <h2 className="text-xl font-semibold mb-1">{thread.title}</h2>
      <p className="text-gray-600 text-sm">
        Started by {thread.author} on {new Date(thread.date).toLocaleDateString()}
      </p>
      <Link to={`/thread/${thread.id}`} className="text-blue-600 hover:underline mt-2 block">
        View Discussion
      </Link>
    </div>
  );
}

export default ThreadCard;
