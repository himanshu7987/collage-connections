import React from "react";

function Post({ post }) {
  return (
    <div className="border-b border-gray-300 py-3">
      <p className="font-semibold">{post.author}</p>
      <p className="text-gray-700 whitespace-pre-line">{post.content}</p>
      <p className="text-gray-500 text-sm">{new Date(post.date).toLocaleDateString()}</p>
    </div>
  );
}

export default Post;
