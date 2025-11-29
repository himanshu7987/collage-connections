import React from "react";
import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import { Link } from "react-router-dom";

function ProjectList() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Submitted Projects</h1>
      <Link
        to="/project/submit"
        className="inline-block bg-blue-600 text-white px-4 py-2 rounded mb-6 hover:bg-blue-700"
      >
        + Submit New Project
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

export default ProjectList;
