import React from "react";
import { useParams, Link } from "react-router-dom";
import notices from "../data/notices";

function NoticeDetail() {
  const { id } = useParams();
  const notice = notices.find(n => n.id === parseInt(id));

  if (!notice) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <p className="text-red-600 font-semibold">Notice not found</p>
        <Link to="/notices" className="text-blue-600 hover:underline">Back to Notices</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-3xl font-bold mb-4">{notice.title}</h1>
      <p className="text-gray-600 mb-2">{new Date(notice.date).toLocaleDateString()}</p>
      <p className="text-gray-800 whitespace-pre-line">{notice.content}</p>
      <Link to="/notices" className="mt-6 inline-block text-blue-600 hover:underline">
        Back to Notices
      </Link>
    </div>
  );
}

export default NoticeDetail;
