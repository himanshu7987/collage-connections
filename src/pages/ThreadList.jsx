import React from "react";
import threads from "../data/threads";
import ThreadCard from "../components/ThreadCard";

function ThreadList() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Discussion Threads</h1>
      <div className="space-y-6">
        {threads.map(thread => (
          <ThreadCard key={thread.id} thread={thread} />
        ))}
      </div>
    </div>
  );
}

export default ThreadList;
