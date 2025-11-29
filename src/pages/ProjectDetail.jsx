import React from "react";
import { useParams, Link } from "react-router-dom";
import projects from "../data/projects";

function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find(p => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <p className="text-red-600 font-semibold">Project not found</p>
        <Link to="/projects" className="text-blue-600 hover:underline">Back to Projects</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-3xl font-bold mb-4">{project.title}</h1>
      <p className="mb-2"><strong>Submitted by:</strong> {project.submittedBy}</p>
      <p className="mb-2"><strong>Submission Date:</strong> {new Date(project.submissionDate).toLocaleDateString()}</p>
      <p className="mb-4 whitespace-pre-line">{project.description}</p>
      <p className="mb-4"><strong>File:</strong> {project.fileName}</p>
      <Link to="/projects" className="text-blue-600 hover:underline">Back to Projects</Link>
    </div>
  );
}

export default ProjectDetail;
