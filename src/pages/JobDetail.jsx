import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import jobs from "../data/jobs";

function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = jobs.find(j => j.id === parseInt(id));

  if (!job) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <p className="text-red-600 font-semibold">Job listing not found</p>
        <Link to="/jobs" className="text-blue-600 hover:underline">Back to Jobs</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-3xl font-bold mb-4">{job.title}</h1>
      <p className="mb-2"><strong>Company:</strong> {job.company}</p>
      <p className="mb-2"><strong>Location:</strong> {job.location}</p>
      <p className="mb-2"><strong>Duration:</strong> {job.duration}</p>
      <p className="mb-2"><strong>Stipend:</strong> {job.stipend}</p>
      <p className="mb-4 whitespace-pre-line">{job.description}</p>
      <button
        onClick={() => navigate(`/apply/${job.id}`)}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Apply Now
      </button>
      <Link to="/jobs" className="block mt-4 text-blue-600 hover:underline">Back to Jobs</Link>
    </div>
  );
}

export default JobDetail;
