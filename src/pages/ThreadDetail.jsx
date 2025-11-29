import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import threadsData from "../data/threads";
import Post from "../components/Post";
import NewPostForm from "../components/NewPostForm";

function ThreadDetail() {
  const { id } = useParams();
  const thread = threadsData.find(t => t.id === parseInt(id));

  const [posts, setPosts] = useState(thread ? thread.posts : []);

  if (!thread) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <p className="text-red-600 font-semibold">Thread not found</p>
        <Link to="/forum" className="text-blue-600 hover:underline">Back to Threads</Link>
      </div>
    );
  }

  function handleAddPost(newContent) {
    const newPost = {
      id: Date.now(),
      author: "Current User",
      content: newContent,
      date: new Date().toISOString()
    };
    setPosts(prev => [...prev, newPost]);
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-3xl font-bold mb-4">{thread.title}</h1>
      <p className="mb-6 text-gray-600">
        Started by {thread.author} on {new Date(thread.date).toLocaleDateString()}
      </p>

      <div className="space-y-4">
        {posts.map(post => (
          <Post key={post.id} post={post} />
        ))}
      </div>

      <NewPostForm onAddPost={handleAddPost} />

      <Link to="/forum" className="mt-6 inline-block text-blue-600 hover:underline">
        Back to Threads
      </Link>
    </div>
  );
}

export default ThreadDetail;
