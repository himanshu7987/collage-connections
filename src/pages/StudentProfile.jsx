import React from "react";
import { useParams, Link } from "react-router-dom";
import students from "../data/students";

function StudentProfile() {
  const { id } = useParams();
  const student = students.find(stu => stu.id === parseInt(id));

  if (!student) {
    return <div>Student not found</div>;
  }

  return (
    <div>
      <h1>{student.name}</h1>
      <p>Email: {student.email}</p>
      <p>Course: {student.course}</p>
      <p>Year: {student.year}</p>
      <Link to="/">Back to list</Link>
    </div>
  );
}

export default StudentProfile;
