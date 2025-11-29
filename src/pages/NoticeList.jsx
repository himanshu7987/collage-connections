import React from "react";
import notices from "../data/notices";
import NoticeCard from "../components/NoticeCard";

function NoticeList() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Campus Notices</h1>
      <div className="space-y-6">
        {notices.map(notice => (
          <NoticeCard key={notice.id} notice={notice} />
        ))}
      </div>
    </div>
  );
}

export default NoticeList;
