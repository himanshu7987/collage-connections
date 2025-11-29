import React from "react";
import { Link } from "react-router-dom";

function ProjectCard({ project }) {
  return (
    <div className="border rounded p-4 shadow hover:shadow-lg transition cursor-pointer">
      <h2 className="text-xl font-semibold">{project.title}</h2>
      <p className="text-gray-700">Submitted by: {project.submittedBy}</p>
      <p className="text-gray-600">Date: {new Date(project.submissionDate).toLocaleDateString()}</p>
      <Link to={`/project/${project.id}`} className="text-blue-600 hover:underline mt-2 block">
        View Details
      </Link>
    </div>
  );
}

export default ProjectCard;
