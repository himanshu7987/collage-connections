import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import jobs from "../data/jobs";
import ApplicationForm from "../components/ApplicationForm";

function ApplicationPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = jobs.find(j => j.id === parseInt(id));

  function handleFormSubmit(formData) {
    alert(`Application submitted for ${job.title} by ${formData.fullName}`);
    navigate("/jobs");
  }

  if (!job) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <p className="text-red-600">Job not found</p>
        <button onClick={() => navigate("/jobs")} className="text-blue-600 hover:underline">Back to Jobs</button>
      </div>
    );
  }

  return <ApplicationForm jobTitle={job.title} onSubmit={handleFormSubmit} />;
}

export default ApplicationPage;
