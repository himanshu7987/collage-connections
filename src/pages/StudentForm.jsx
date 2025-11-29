import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import students from "../data/students";

export default function StudentForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    year: "",
  });

  useEffect(() => {
    if (isEdit) {
      const student = students.find((s) => s.id === parseInt(id));
      if (student) setForm(student);
    }
  }, [id, isEdit]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert(`${isEdit ? "Updated" : "Added"} student: ${form.name}`);
    navigate("/");
  }

  return (
    <div className="max-w-md mx-auto mt-10 bg-white rounded shadow p-6">
      <h2 className="text-xl font-bold mb-6">{isEdit ? "Edit" : "Add"} Student</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-blue-500"
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-blue-500"
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-blue-500"
          type="text"
          name="course"
          placeholder="Course"
          value={form.course}
          onChange={handleChange}
          required
        />
        <input
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-blue-500"
          type="text"
          name="year"
          placeholder="Year"
          value={form.year}
          onChange={handleChange}
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white font-semibold px-4 py-2 rounded hover:bg-blue-700"
        >
          {isEdit ? "Update" : "Add"} Student
        </button>
      </form>
    </div>
  );
}
