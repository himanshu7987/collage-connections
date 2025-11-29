import React, { useState } from "react";

function NewPostForm({ onAddPost }) {
  const [content, setContent] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (content.trim() === "") return;
    onAddPost(content);
    setContent("");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6">
      <textarea
        placeholder="Write your post here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full h-24 p-3 border rounded shadow-sm focus:outline-blue-500"
        required
      />
      <button
        type="submit"
        className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Add Post
      </button>
    </form>
  );
}

export default NewPostForm;
