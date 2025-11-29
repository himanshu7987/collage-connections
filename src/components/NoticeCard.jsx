import React from "react";
import { Link } from "react-router-dom";

function NoticeCard({ notice }) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition cursor-pointer">
      <h2 className="text-xl font-semibold mb-1">{notice.title}</h2>
      <p className="text-gray-600 text-sm mb-2">{new Date(notice.date).toLocaleDateString()}</p>
      <p className="text-gray-700 truncate">{notice.content}</p>
      <Link
        to={`/notice/${notice.id}`}
        className="block mt-2 text-blue-600 hover:underline"
      >
        Read More
      </Link>
    </div>
  );
}

export default NoticeCard;
