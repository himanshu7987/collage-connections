import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ProjectSubmit() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    submittedBy: "",
    description: "",
    file: null
  });

  function handleChange(e) {
    const { name, value, files } = e.target;
    if(name === "file") {
      setForm({ ...form, file: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Project "${form.title}" submitted by ${form.submittedBy}`);
    navigate("/projects");
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-6 rounded shadow space-y-4">
      <h2 className="text-xl font-bold mb-4">Submit New Project</h2>
      <input
        type="text"
        name="title"
        placeholder="Project Title"
        value={form.title}
        onChange={handleChange}
        required
        className="w-full border border-gray-300 rounded px-3 py-2"
      />
      <input
        type="text"
        name="submittedBy"
        placeholder="Your Name"
        value={form.submittedBy}
        onChange={handleChange}
        required
        className="w-full border border-gray-300 rounded px-3 py-2"
      />
      <textarea
        name="description"
        placeholder="Project Description"
        value={form.description}
        onChange={handleChange}
        required
        className="w-full border border-gray-300 rounded px-3 py-2 h-24"
      />
      <div>
        <label className="block mb-1">Upload Project File</label>
        <input
          type="file"
          name="file"
          accept=".zip,.rar,.pdf,.docx"
          onChange={handleChange}
          required
          className="w-full"
        />
      </div>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Submit Project
      </button>
    </form>
  );
}

export default ProjectSubmit;
