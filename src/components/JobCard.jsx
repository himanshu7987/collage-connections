import React from "react";
import { Link } from "react-router-dom";

function JobCard({ job }) {
  return (
    <div className="border rounded p-4 shadow hover:shadow-lg transition cursor-pointer">
      <h2 className="text-xl font-semibold">{job.title}</h2>
      <p className="text-gray-700">{job.company} - {job.location}</p>
      <p className="text-gray-600">{job.duration} | {job.stipend}</p>
      <Link to={`/job/${job.id}`} className="text-blue-600 hover:underline mt-2 block">
        View Details & Apply
      </Link>
    </div>
  );
}

export default JobCard;
