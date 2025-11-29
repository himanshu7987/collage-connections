import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import events from "../data/events";
import RegistrationForm from "../components/RegistrationForm";

function RegistrationPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find(e => e.id === parseInt(id));

  function handleFormSubmit(formData) {
    alert(`Registration submitted for ${event.name} by ${formData.name}`);
    navigate("/events");
  }

  if (!event) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <p className="text-red-600">Event not found</p>
        <button onClick={() => navigate("/events")} className="text-blue-600 hover:underline">Back to Events</button>
      </div>
    );
  }

  return <RegistrationForm eventName={event.name} onSubmit={handleFormSubmit} />;
}

export default RegistrationPage;
